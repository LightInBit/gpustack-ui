import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import test from 'node:test';

test('UI_PORT takes precedence over the development .env default', () => {
  const port = execFileSync(
    process.execPath,
    [
      '--import',
      'tsx',
      '-e',
      "require('./config/config.ts'); process.stdout.write(process.env.PORT)"
    ],
    {
      cwd: new URL('../../', import.meta.url),
      encoding: 'utf8',
      env: {
        ...process.env,
        NODE_ENV: 'development',
        PORT: '9000',
        UI_PORT: '9123'
      }
    }
  );
  assert.equal(port, '9123');
});
