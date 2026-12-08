import { NextResponse } from 'next/server';
import { applyVerifiedPayment } from '@/lib/commerce/orders';
import { verifyPaystackWebhookSignature } from '@/lib/commerce/paystack';

export const runtime = 'nodejs';

/**
 * Paystack webhook — signature-verified and idempotent.
 * Paid status is only set here (or via server-side /reconcile verify), never from the browser redirect.
 */
export async function POST(request: Request) {
  const rawBody = await request.text();

  let valid = false;
  try {
    valid = verifyPaystackWebhookSignature(rawBody, request.headers);
  } catch {
    valid = false;
  }

  if (!valid) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  let event: {
    event?: string;
    data?: {
      id?: number;
      reference?: string;
      amount?: number;
      currency?: string;
      status?: string;
      paid_at?: string;
    };
  };

  try {
    event = JSON.parse(rawBody) as typeof event;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  // Acknowledge quickly; process charge.success idempotently.
  if (event.event === 'charge.success' && event.data?.reference) {
    try {
      await applyVerifiedPayment({
        eventKey: `webhook:${event.data.id ?? event.data.reference}:${event.event}`,
        eventType: event.event,
        reference: event.data.reference,
        amountKobo: event.data.amount ?? 0,
        currency: event.data.currency ?? 'NGN',
        payload: event,
        paidAt: event.data.paid_at ? new Date(event.data.paid_at) : new Date(),
      });
    } catch (error) {
      console.error('paystack webhook processing', error);
      // Still 200 after signature OK so Paystack does not infinite-retry signature-valid bad amounts.
      // Amount mismatches are logged via PaymentEvent with success=false inside applyVerifiedPayment.
    }
  }

  return NextResponse.json({ received: true });
}
