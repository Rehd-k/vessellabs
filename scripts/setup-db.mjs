/**
 * Interactive DB bootstrap helper for Phase 4.
 * Creates a temporary Prisma Postgres DB (via create-db), writes .env,
 * inits schema, and seeds pricing.
 *
 *   node scripts/setup-db.mjs
 */
import { spawnSync } from 'node:child_process';
import { writeFileSync, existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const envPath = resolve(root, '.env');

function run(command, args, env = process.env) {
  const result = spawnSync(command, args, {
    cwd: root,
    env,
    encoding: 'utf8',
    shell: true,
    stdio: ['inherit', 'pipe', 'pipe'],
  });
  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} failed with exit ${result.status}`);
  }
  return result.stdout ?? '';
}

function ensureEnv(connectionString) {
  const line = `DATABASE_URL="${connectionString}"`;
  if (!existsSync(envPath)) {
    writeFileSync(envPath, `${line}\n`, 'utf8');
    console.log('Wrote .env');
    return;
  }
  const current = readFileSync(envPath, 'utf8');
  if (/^DATABASE_URL=/m.test(current)) {
    writeFileSync(envPath, current.replace(/^DATABASE_URL=.*$/m, line), 'utf8');
    console.log('Updated DATABASE_URL in .env');
  } else {
    writeFileSync(envPath, `${current.trimEnd()}\n${line}\n`, 'utf8');
    console.log('Appended DATABASE_URL to .env');
  }
}

const createOut = run('npx', ['create-db@latest', '--json']);
const jsonStart = createOut.indexOf('{');
const payload = JSON.parse(createOut.slice(jsonStart));
if (!payload.success || !payload.connectionString) {
  throw new Error('create-db did not return a connection string');
}

console.log(payload.userMessage);
console.log('Claim URL:', payload.claimUrl);

ensureEnv(payload.connectionString);

const env = { ...process.env, DATABASE_URL: payload.connectionString };
run('npx', ['prisma', 'contract', 'emit'], env);
run('npx', ['prisma', 'db', 'init'], env);
run('npx', ['tsx', 'scripts/seed-pricing.ts'], env);

console.log('Database ready. Catalogue seeded.');
