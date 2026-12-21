import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(process.cwd());

await rm(resolve(root, 'assets'), { recursive: true, force: true });
await cp(resolve(root, 'dist/index.html'), resolve(root, 'index.html'), { force: true });
await mkdir(resolve(root, 'assets'), { recursive: true });
await cp(resolve(root, 'dist/assets'), resolve(root, 'assets'), { recursive: true, force: true });

for (const name of ['.htaccess', 'api']) {
  await rm(resolve(root, name), { recursive: true, force: true });
}
await cp(resolve(root, 'dist/.htaccess'), resolve(root, '.htaccess'), { force: true });
await cp(resolve(root, 'dist/api'), resolve(root, 'api'), { recursive: true, force: true });

for (const name of await readdir(resolve(root, 'public'))) {
  const source = resolve(root, 'public', name);
  const destination = resolve(root, name);
  await rm(destination, { recursive: true, force: true });
  await cp(source, destination, { recursive: true, force: true });
}
