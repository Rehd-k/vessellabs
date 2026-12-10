import { NextResponse } from 'next/server';
import {
  AbandonedError,
  upsertAbandonedConfiguration,
} from '@/lib/commerce/abandoned';
import type { ConfiguratorDraft } from '@/lib/commerce/configurator';
import { isDatabaseConfigured } from '@/prisma/db';

/** Public beacon , configurator drafts with contact or progress. */
export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ ok: false, skipped: true }, { status: 200 });
  }

  let body: { clientKey?: string; draft?: ConfiguratorDraft };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  if (!body.clientKey || !body.draft) {
    return NextResponse.json({ error: 'clientKey and draft are required.' }, { status: 400 });
  }

  try {
    const row = await upsertAbandonedConfiguration({
      clientKey: body.clientKey,
      draft: body.draft,
    });
    return NextResponse.json({ ok: true, captured: Boolean(row) });
  } catch (error) {
    if (error instanceof AbandonedError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    console.error('abandoned-configs', error);
    return NextResponse.json({ error: 'Failed to capture draft' }, { status: 500 });
  }
}
