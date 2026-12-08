import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);

/** Long-lived Postgres client for Next.js route handlers and scripts. */
export const db = postgres({
  contract,
  url: process.env['DATABASE_URL'],
});

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env['DATABASE_URL']?.trim());
}
