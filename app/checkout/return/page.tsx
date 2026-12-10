'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { SecondaryPageShell } from '../../component/SecondaryPageShell';

function ReturnContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order') ?? searchParams.get('trxref') ?? '';
  const reference = searchParams.get('reference') ?? '';
  const missingRefs = !orderId && !reference;

  const initial = useMemo(
    () =>
      missingRefs
        ? ({ status: 'error' as const, message: 'Missing order reference.' })
        : ({ status: 'checking' as const, message: 'Confirming payment with Paystack…' }),
    [missingRefs],
  );

  const [status, setStatus] = useState<'checking' | 'paid' | 'pending' | 'error'>(initial.status);
  const [message, setMessage] = useState(initial.message);
  const [publicId, setPublicId] = useState(orderId);

  useEffect(() => {
    if (missingRefs) return;

    let cancelled = false;
    let attempts = 0;
    let timer: number | undefined;
    let activeId = orderId;

    const tick = async () => {
      attempts += 1;
      try {
        if (!activeId) {
          setStatus('error');
          setMessage('Missing order id.');
          return;
        }

        const res = await fetch(`/api/checkout/orders/${encodeURIComponent(activeId)}/reconcile`, {
          method: 'POST',
        });
        const data = await res.json();
        if (cancelled) return;

        if (!res.ok) {
          setStatus('error');
          setMessage(data.error || 'Could not confirm payment');
          return;
        }

        if (data.order?.publicId) {
          activeId = data.order.publicId as string;
          setPublicId(activeId);
        }

        if (data.paid || data.order?.status === 'paid') {
          setStatus('paid');
          setMessage(
            'Payment verified. Your organisation account and deployment are being prepared.',
          );
          return;
        }

        if (attempts < 8) {
          setStatus('pending');
          setMessage('Waiting for Paystack webhook confirmation…');
          timer = window.setTimeout(() => void tick(), 2000);
          return;
        }

        setStatus('pending');
        setMessage(
          'Payment is still pending webhook confirmation. You can refresh this page shortly , we never mark orders paid from the browser redirect alone.',
        );
      } catch {
        if (!cancelled) {
          setStatus('error');
          setMessage('Could not confirm payment.');
        }
      }
    };

    void tick();
    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
    };
  }, [missingRefs, orderId]);

  return (
    <SecondaryPageShell rhythm="ice">
      <section className="px-5 py-16 md:px-12 md:py-24 xl:px-20">
        <div className="mx-auto max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-surface-tint">
            Payment return
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-on-surface md:text-4xl">
            {status === 'paid'
              ? 'Payment verified'
              : status === 'error'
                ? 'Confirmation issue'
                : 'Confirming payment'}
          </h1>
          <p className="mt-4 text-on-surface-variant" role="status" aria-live="polite">
            {message}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {publicId ? (
              <Link
                href={`/checkout?order=${encodeURIComponent(publicId)}`}
                className="btn-primary-bloom inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold"
              >
                Return to checkout
              </Link>
            ) : null}
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center rounded-full border border-glass-border px-5 text-sm font-medium text-on-surface hover:border-surface-tint"
            >
              Talk to our team
            </Link>
          </div>
        </div>
      </section>
    </SecondaryPageShell>
  );
}

export default function CheckoutReturnPage() {
  return (
    <Suspense
      fallback={
        <SecondaryPageShell rhythm="ice">
          <div className="px-5 py-24 text-center text-on-surface-variant">
            Confirming payment…
          </div>
        </SecondaryPageShell>
      }
    >
      <ReturnContent />
    </Suspense>
  );
}
