import { cookies } from 'next/headers';
import {
  ADMIN_SESSION_COOKIE,
  isAdminAuthConfigured,
  readAdminSessionToken,
} from './session-token';

export {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_TTL_SECONDS,
  adminSessionCookieOptions,
  createAdminSessionToken,
  isAdminAuthConfigured,
  verifyAdminPassword,
} from './session-token';

/** Server Components / route handlers — re-verify the cookie next to data. */
export async function getAdminSession(): Promise<{ ok: true } | null> {
  if (!isAdminAuthConfigured()) return null;
  try {
    const jar = await cookies();
    const token = jar.get(ADMIN_SESSION_COOKIE)?.value;
    return (await readAdminSessionToken(token)) ? { ok: true } : null;
  } catch {
    return null;
  }
}

export async function requireAdminSession(): Promise<{ ok: true }> {
  const session = await getAdminSession();
  if (!session) {
    throw new AdminAuthError('Unauthorized');
  }
  return session;
}

export class AdminAuthError extends Error {
  constructor(message = 'Unauthorized') {
    super(message);
    this.name = 'AdminAuthError';
  }
}
