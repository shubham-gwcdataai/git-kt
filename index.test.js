const test = require('node:test');
const assert = require('node:assert');
const { capitalizeFirstLetter } = require('./index');

test('capitalizeFirstLetter should uppercase the first character of a string', () => {
  assert.strictEqual(capitalizeFirstLetter('hello'), 'Hello');
});

test('capitalizeFirstLetter should leave the rest of the string unchanged', () => {
  assert.strictEqual(capitalizeFirstLetter('hello world'), 'Hello world');
});

test('capitalizeFirstLetter should handle empty string', () => {
  assert.strictEqual(capitalizeFirstLetter(''), '');
});

test('capitalizeFirstLetter should handle single-character string', () => {
  assert.strictEqual(capitalizeFirstLetter('a'), 'A');
});
