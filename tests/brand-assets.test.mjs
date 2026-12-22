import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

function checkPng(data, size) {
  assert.equal(data.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(data.readUInt32BE(16), size);
  assert.equal(data.readUInt32BE(20), size);
}

test('favicon variants are square and use the official standalone mark', () => {
  const source = readFileSync('public/images/brand/sebs-labs.svg', 'utf8');
  const icon = readFileSync('public/favicon.svg', 'utf8');
  assert.doesNotMatch(icon, /<(text|image|script)\b/i);
  const marks = svg => svg.match(/<(?:circle|ellipse)\b[^>]*>/g);
  assert.ok(marks(source)?.length);
  assert.deepEqual(marks(icon), marks(source));
  for (const size of [16, 32, 48, 96, 192, 512]) {
    checkPng(readFileSync(`public/favicon-${size}x${size}.png`), size);
  }
  checkPng(readFileSync('public/apple-touch-icon.png'), 180);
});

test('one stable ICO asset contains the small PNG variants', () => {
  assert.equal(existsSync('src/app/favicon.ico'), false);
  const ico = readFileSync('public/favicon.ico');
  assert.equal(ico.readUInt32LE(0), 65536);
  assert.equal(ico.readUInt16LE(4), 3);
  for (const [i, size] of [16, 32, 48].entries()) {
    const entry = 6 + i * 16;
    assert.equal(ico[entry], size);
    assert.equal(ico[entry + 1], size);
    const offset = ico.readUInt32LE(entry + 12);
    const length = ico.readUInt32LE(entry + 8);
    assert.deepEqual(ico.subarray(offset, offset + length), readFileSync(`public/favicon-${size}x${size}.png`));
  }
});
