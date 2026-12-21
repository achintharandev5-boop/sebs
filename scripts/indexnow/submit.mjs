import { readFile, mkdir, rename, writeFile } from 'node:fs/promises';
import { indexNowKey, keyPath } from '../../src/config/indexnow.mjs';
import { productionRun, submitIndexNow } from './client.mjs';

async function run() {
  const env = process.env;
  const event = env.GITHUB_ACTIONS === 'true' && env.GITHUB_EVENT_PATH
    ? JSON.parse(await readFile(env.GITHUB_EVENT_PATH, 'utf8')) : null;
  if (!productionRun(env, event)) {
    console.info('IndexNow disabled outside the approved production workflow. No requests made.');
    return;
  }

  const args = process.argv.slice(2);
  const changedOnly = args[0] === '--changed';
  if (args.length > 1 || (args.length && !changedOnly && args[0] !== '--all')) {
    throw new Error('Expected --changed or --all');
  }
  if (!/^[a-f0-9]{32}$/.test(indexNowKey) ||
      await readFile('public' + keyPath, 'utf8') !== indexNowKey) {
    throw new Error('Invalid IndexNow verification file');
  }

  const file = '.indexnow/snapshot.json';
  let previous = {};
  try {
    previous = JSON.parse(await readFile(file, 'utf8'));
    if (!previous || Array.isArray(previous) || typeof previous !== 'object') throw new Error('Invalid snapshot');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    console.info('No prior snapshot. Seeding from all current public pages.');
  }
  const { current } = await submitIndexNow({ changedOnly, previous, event });
  await mkdir('.indexnow', { recursive: true });
  await writeFile(file + '.tmp', JSON.stringify(current, null, 2));
  await rename(file + '.tmp', file);
}

run().catch(error => {
  console.error('IndexNow failed:', error.message);
  process.exitCode = 1;
});
