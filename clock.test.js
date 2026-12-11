import test from 'node:test';
import assert from 'node:assert/strict';
import { formatTime } from './clock.js';
import { makeServer } from './server.js';

for (const [h, m, s, expected] of [
  [0, 0, 0, '00:00:00'], [9, 5, 3, '09:05:03'],
  [12, 30, 45, '12:30:45'], [23, 59, 59, '23:59:59']
]) {
  test(`format ${expected}`, () => {
    assert.equal(formatTime(new Date(2026, 0, 1, h, m, s)), expected);
  });
}
test('midnight rollover', () => {
  const date = new Date(2026, 0, 1, 23, 59, 59);
  date.setSeconds(date.getSeconds() + 1);
  assert.equal(formatTime(date), '00:00:00');
});
test('HTTP application and missing route', async t => {
  const server = makeServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const url = `http://127.0.0.1:${server.address().port}`;
  const home = await fetch(url);
  assert.equal(home.status, 200);
  assert.match(await home.text(), /id="clock"/);
  const module = await fetch(`${url}/clock.js`);
  assert.match(module.headers.get('content-type'), /javascript/);
  assert.deepEqual(await (await fetch(`${url}/health`)).json(), {status: 'ok'});
  assert.equal((await fetch(`${url}/missing`)).status, 404);
});
