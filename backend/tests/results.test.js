// Results endpoint data passed to the print sheet.
const test = require('node:test');
const assert = require('node:assert/strict');
process.env.MONGODB_URI = 'x'; process.env.JWT_SECRET = 'x'.repeat(40); process.env.SCHOOL = 'treasure-crest';

const { Cfg } = require('../src/models');
const lookup = require('../src/services/lookup');
lookup.getClass = async () => ({ _id: 'c1', name: 'Primary 1', level: 'primary' });

const classStatusPath = require.resolve('../src/services/classStatus');
require(classStatusPath);
require.cache[classStatusPath].exports = async () => ({ st: { ready: false }, L: [], sheets: [], reps: [] });

const image = 'data:image/png;base64,iVBORw0KGgo=';
Cfg.findById = async id => id === 'term' ? { v: { term: 'First', session: '2025/2026' } } : id === 'signature' ? { v: image } : null;

const api = require('../src/routes/results.routes');
const route = api.stack.find(layer => layer.route?.path === '/classes/:id/results').route;
const handler = route.stack.at(-1).handle;

test('live results include the saved signature in term settings', async () => {
  let result;
  await handler({ params: { id: 'c1' } }, { json: value => { result = value; } }, error => { throw error; });
  assert.equal(result.term.signature, image);
  assert.deepEqual(result.term, { term: 'First', session: '2025/2026', signature: image });
});
