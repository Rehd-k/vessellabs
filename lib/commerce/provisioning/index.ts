/**
 * Provisioning — auto account + deployment job after verified payment.
 */
import { Resend } from 'resend';
import { db, isDatabaseConfigured } from '@/prisma/db';
import { getProductById } from '../catalogue';
import { getOrderById, OrderError } from '../orders';

export type DeploymentStatus =
  | 'queued'
  | 'account_created'
  | 'implementation'
  | 'training'
  | 'live';

export const DEPLOYMENT_STATUSES: DeploymentStatus[] = [
  'queued',
  'account_created',
  'implementation',
  'training',
  'live',
];

export class ProvisioningError extends Error {
  constructor(
    message: string,
    readonly code: 'NOT_CONFIGURED' | 'NOT_FOUND' | 'INVALID',
  ) {
    super(message);
    this.name = 'ProvisioningError';
  }
}

async function notifyOps(job: {
  id: string;
  orderId: string;
  orgName: string;
  productId: string;
  contactEmail: string;
}) {
  const notificationEmail = process.env.DEMO_NOTIFICATION_EMAIL;
  const fromEmail = process.env.RESEND_FROM_EMAIL;
  if (!process.env.RESEND_API_KEY || !notificationEmail || !fromEmail) {
    console.info('[provisioning] Ops notify skipped — email not configured.', job.id);
    return;
  }

  const product = getProductById(job.productId);
  const resend = new Resend(process.env.RESEND_API_KEY);
  await resend.emails.send({
    from: fromEmail,
    to: notificationEmail,
    subject: `[Vessel] Deployment queued — ${job.orgName}`,
    text: [
      'New paid order ready for implementation.',
      '',
      `Deployment: ${job.id}`,
      `Organisation: ${job.orgName}`,
      `Product: ${product?.name ?? job.productId}`,
      `Contact: ${job.contactEmail}`,
      `Order id: ${job.orderId}`,
    ].join('\n'),
  });
}

async function sendWelcomeEmail(input: {
  adminEmail: string;
  adminName: string;
  orgName: string;
  productId: string;
}) {
  const fromEmail = process.env.RESEND_FROM_EMAIL;
  if (!process.env.RESEND_API_KEY || !fromEmail) {
    console.info('[provisioning] Welcome email skipped — email not configured.');
    return false;
  }

  const product = getProductById(input.productId);
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: fromEmail,
    to: input.adminEmail,
    subject: `Welcome to Vessel — ${input.orgName}`,
    text: [
      `Hello ${input.adminName},`,
      '',
      `Thank you for choosing Vessel. Your ${product?.name ?? 'product'} workspace for ${input.orgName} is being prepared.`,
      '',
      'Our implementation team will reach out shortly with next steps, access details, and training schedule.',
      '',
      '— Vessel',
    ].join('\n'),
  });

  if (error) {
    console.error('[provisioning] Welcome email failed', error);
    return false;
  }
  return true;
}

/**
 * Create organisation account + deployment job for a paid order.
 * Idempotent on orderId.
 */
export async function enqueueProvisioning(orderId: string) {
  if (!isDatabaseConfigured()) {
    throw new ProvisioningError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }

  const existing = await db.orm.public.DeploymentJob.where({ orderId }).first();
  if (existing) {
    return getDeploymentById(existing.id);
  }

  const order = await getOrderById(orderId);
  if (order.status !== 'paid') {
    throw new ProvisioningError('Order must be paid before provisioning.', 'INVALID');
  }
  if (!order.orgName || !order.contactEmail) {
    throw new ProvisioningError('Order is missing organisation or contact email.', 'INVALID');
  }

  const adminName = order.contactName?.trim() || order.orgName;
  const adminEmail = order.contactEmail.trim().toLowerCase();

  const organisation = await db.orm.public.OrganisationAccount.create({
    orderId: order.id,
    orgName: order.orgName.trim(),
    adminEmail,
    adminName,
  });

  const welcomeSent = await sendWelcomeEmail({
    adminEmail,
    adminName,
    orgName: organisation.orgName,
    productId: order.productId,
  });

  if (welcomeSent) {
    await db.orm.public.OrganisationAccount.where({ id: organisation.id }).update({
      welcomeSentAt: new Date(),
    });
  }

  const job = await db.orm.public.DeploymentJob.create({
    orderId: order.id,
    organisationId: organisation.id,
    productId: order.productId,
    status: 'account_created',
    orgName: organisation.orgName,
    contactEmail: adminEmail,
    contactName: adminName,
    statusUpdatedAt: new Date(),
  });

  try {
    await notifyOps({
      id: job.id,
      orderId: order.id,
      orgName: job.orgName,
      productId: job.productId,
      contactEmail: job.contactEmail,
    });
  } catch (error) {
    console.error('[provisioning] Ops notify failed', error);
  }

  return getDeploymentById(job.id);
}

export async function getDeploymentById(id: string) {
  if (!isDatabaseConfigured()) {
    throw new ProvisioningError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }
  const job = await db.orm.public.DeploymentJob.where({ id }).first();
  if (!job) throw new ProvisioningError('Deployment not found.', 'NOT_FOUND');
  return job;
}

export async function listDeployments(limit = 100) {
  if (!isDatabaseConfigured()) {
    throw new ProvisioningError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }
  return db.orm.public.DeploymentJob.orderBy((j) => j.createdAt.desc())
    .limit(limit)
    .all();
}

export async function updateDeploymentStatus(
  id: string,
  status: DeploymentStatus,
  notes?: string,
) {
  if (!DEPLOYMENT_STATUSES.includes(status)) {
    throw new ProvisioningError('Invalid deployment status.', 'INVALID');
  }
  const existing = await getDeploymentById(id);
  await db.orm.public.DeploymentJob.where({ id: existing.id }).update({
    status,
    notes: notes?.trim() || existing.notes,
    statusUpdatedAt: new Date(),
  });
  return getDeploymentById(id);
}

export function serializeDeployment(job: Awaited<ReturnType<typeof getDeploymentById>>) {
  const product = getProductById(job.productId);
  return {
    id: job.id,
    orderId: job.orderId,
    organisationId: job.organisationId,
    productId: job.productId,
    productName: product?.name ?? job.productId,
    status: job.status,
    orgName: job.orgName,
    contactEmail: job.contactEmail,
    contactName: job.contactName,
    notes: job.notes,
    statusUpdatedAt: job.statusUpdatedAt,
    createdAt: job.createdAt,
    updatedAt: job.updatedAt,
  };
}

/** Best-effort hook from payment — never fail the payment path. */
export async function tryEnqueueProvisioning(orderId: string) {
  try {
    return await enqueueProvisioning(orderId);
  } catch (error) {
    if (error instanceof OrderError || error instanceof ProvisioningError) {
      console.error('[provisioning]', error.message);
    } else {
      console.error('[provisioning]', error);
    }
    return null;
  }
}
