import { createHash } from 'node:crypto';
import { db, isDatabaseConfigured } from '@/prisma/db';
import { toJsonValue } from '../json';
import { getProductById } from '../catalogue';
import { formatNaira } from '../pricing/engine';

export type ContractStatus = 'draft' | 'sent' | 'signed' | 'void';
export type SignatureMethod = 'clickwrap' | 'external';

export class ContractError extends Error {
  constructor(
    message: string,
    readonly code: 'NOT_CONFIGURED' | 'NOT_FOUND' | 'IMMUTABLE' | 'INVALID',
  ) {
    super(message);
    this.name = 'ContractError';
  }
}

export interface ContractSnapshot {
  productName: string;
  orgName: string;
  contactName: string;
  contactEmail: string;
  implementationLabel: string;
  monthlyLabel: string;
  requiresConsultation: boolean;
  orderPublicId: string;
}

/** Generate a Vessel licence agreement from the frozen commercial snapshot. */
export function renderLicenceAgreement(snapshot: ContractSnapshot): {
  title: string;
  bodyMarkdown: string;
  contentHash: string;
} {
  const title = `Vessel Software Licence — ${snapshot.productName}`;
  const issued = new Date().toISOString().slice(0, 10);
  const bodyMarkdown = `# ${title}

**Order:** ${snapshot.orderPublicId}  
**Issued:** ${issued}  
**Governing currency:** Nigerian Naira (₦)

## Parties

This Software Licence Agreement (“Agreement”) is between **Vessel** (“Licensor”) and **${snapshot.orgName}** (“Customer”), represented by ${snapshot.contactName} (${snapshot.contactEmail}).

## 1. Licensed software

Licensor grants Customer a non-exclusive, non-transferable licence to use **${snapshot.productName}** as configured in order ${snapshot.orderPublicId}, subject to this Agreement and Vessel’s then-current acceptable use policies.

## 2. Commercial terms

- **Implementation:** ${snapshot.implementationLabel}
- **Subscription:** ${snapshot.monthlyLabel}
${
  snapshot.requiresConsultation
    ? '\nEnterprise or custom scope in this order is subject to a separate commercial schedule agreed in writing.\n'
    : ''
}
Fees are due as stated at checkout. Subscription fees renew monthly unless cancelled in accordance with Vessel’s cancellation terms.

## 3. Implementation

Vessel will create Customer’s organisation account after verified payment. Where human implementation is required, Vessel’s delivery team will coordinate go-live. Timelines depend on Customer readiness and data migration scope.

## 4. Data and security

Customer retains ownership of Customer data. Vessel processes data to provide the service and will apply reasonable technical and organisational security measures. Further detail is set out in Vessel’s Privacy Policy.

## 5. Acceptance

By signing electronically, the signatory confirms they are authorised to bind Customer, have read this Agreement, and agree to its terms. Electronic signature (including click-to-sign attestation) has the same effect as a wet-ink signature for this Agreement.

## 6. Limitation

Except where prohibited by law, Vessel’s aggregate liability under this Agreement is limited to fees paid for the three months preceding the claim. Vessel is not liable for indirect or consequential loss.

---

Vessel — software for organisations charting their next destination.
`;

  const contentHash = createHash('sha256').update(bodyMarkdown).digest('hex');
  return { title, bodyMarkdown, contentHash };
}

export function moneyLabel(
  amount: number | null | undefined,
  custom: boolean,
  cadence: 'one_time' | 'monthly',
): string {
  if (custom || amount == null) return 'Custom / consultation';
  const formatted = formatNaira(amount);
  return cadence === 'monthly' ? `${formatted}/mo` : formatted;
}

export async function generateContractForOrder(orderId: string) {
  if (!isDatabaseConfigured()) {
    throw new ContractError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }

  const order = await db.orm.public.CommerceOrder.where({ id: orderId })
    .include('contract')
    .first();
  if (!order) throw new ContractError('Order not found.', 'NOT_FOUND');
  if (!order.orgName || !order.contactName || !order.contactEmail) {
    throw new ContractError('Organisation details are required before contract generation.', 'INVALID');
  }
  if (order.contract?.status === 'signed') {
    throw new ContractError('Signed contracts cannot be regenerated.', 'IMMUTABLE');
  }

  const product = getProductById(order.productId);
  const snapshot: ContractSnapshot = {
    productName: product?.name ?? order.productId,
    orgName: order.orgName,
    contactName: order.contactName,
    contactEmail: order.contactEmail,
    implementationLabel: moneyLabel(
      order.implementationAmount,
      order.implementationCustom,
      'one_time',
    ),
    monthlyLabel: moneyLabel(order.monthlyAmount, order.monthlyCustom, 'monthly'),
    requiresConsultation: order.requiresConsultation,
    orderPublicId: order.publicId,
  };

  const rendered = renderLicenceAgreement(snapshot);

  if (order.contract) {
    await db.orm.public.LicenceContract.where({ id: order.contract.id }).update({
      version: order.contract.version + 1,
      status: 'sent',
      title: rendered.title,
      bodyMarkdown: rendered.bodyMarkdown,
      contentHash: rendered.contentHash,
      signerName: null,
      signerEmail: null,
      signedAt: null,
      signatureMethod: null,
      signatureMeta: null,
    });
  } else {
    await db.orm.public.LicenceContract.create({
      orderId: order.id,
      version: 1,
      status: 'sent',
      title: rendered.title,
      bodyMarkdown: rendered.bodyMarkdown,
      contentHash: rendered.contentHash,
    });
  }

  if (order.status === 'draft' || order.status === 'awaiting_signature') {
    await db.orm.public.CommerceOrder.where({ id: order.id }).update({
      status: 'awaiting_signature',
    });
  }

  return getContractByOrderId(order.id);
}

export interface ClickwrapSignInput {
  orderId: string;
  signerName: string;
  signerEmail: string;
  accepted: boolean;
  ipAddress?: string;
  userAgent?: string;
}

/** In-app clickwrap e-sign provider — swap for DocuSign/HelloSign later via SignatureMethod.external. */
export async function signContractClickwrap(input: ClickwrapSignInput) {
  if (!isDatabaseConfigured()) {
    throw new ContractError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }
  if (!input.accepted) {
    throw new ContractError('Acceptance is required to sign.', 'INVALID');
  }

  const order = await db.orm.public.CommerceOrder.where({ id: input.orderId })
    .include('contract')
    .first();
  if (!order?.contract) throw new ContractError('Contract not found.', 'NOT_FOUND');
  if (order.contract.status === 'signed') {
    return order.contract;
  }
  if (order.contract.status === 'void') {
    throw new ContractError('Void contracts cannot be signed.', 'IMMUTABLE');
  }

  const signedAt = new Date();
  await db.orm.public.LicenceContract.where({ id: order.contract.id }).update({
    status: 'signed',
    signerName: input.signerName.trim(),
    signerEmail: input.signerEmail.trim().toLowerCase(),
    signedAt,
    signatureMethod: 'clickwrap',
    signatureMeta: toJsonValue({
      provider: 'vessel-clickwrap',
      contentHash: order.contract.contentHash,
      ipAddress: input.ipAddress ?? null,
      userAgent: input.userAgent ?? null,
      signedAt: signedAt.toISOString(),
    }),
  });

  const nextStatus = order.requiresConsultation ? 'consultation' : 'awaiting_payment';
  await db.orm.public.CommerceOrder.where({ id: order.id }).update({
    status: nextStatus,
  });

  return getContractByOrderId(order.id);
}

export async function getContractByOrderId(orderId: string) {
  const contract = await db.orm.public.LicenceContract.where({ orderId }).first();
  if (!contract) throw new ContractError('Contract not found.', 'NOT_FOUND');
  return contract;
}

export async function listContracts(limit = 100) {
  if (!isDatabaseConfigured()) {
    throw new ContractError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }
  return db.orm.public.LicenceContract.orderBy((c) => c.createdAt.desc())
    .limit(limit)
    .all();
}

export function serializeContract(
  contract: Awaited<ReturnType<typeof getContractByOrderId>>,
) {
  return {
    id: contract.id,
    orderId: contract.orderId,
    version: contract.version,
    status: contract.status,
    title: contract.title,
    bodyMarkdown: contract.bodyMarkdown,
    contentHash: contract.contentHash,
    signerName: contract.signerName,
    signerEmail: contract.signerEmail,
    signedAt: contract.signedAt,
    signatureMethod: contract.signatureMethod,
  };
}
