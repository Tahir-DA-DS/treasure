// Grading and school config. Run with: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
process.env.MONGODB_URI = 'x'; process.env.JWT_SECRET = 'x'.repeat(40);

function load(school) {
  process.env.SCHOOL = school;
  for (const k of Object.keys(require.cache)) if (/backend[\\/](src|schools)/.test(k) || /[\\/](src|schools)[\\/]/.test(k)) delete require.cache[k];
  return require('../src/services/grading');
}
const cls = { subjects: [{ _id: 's1', name: 'Maths' }, { _id: 's2', name: 'English' }] };
const L = [{ _id: 'p1', name: 'A' }, { _id: 'p2', name: 'B' }, { _id: 'p3', name: 'C' }];
const sheets = [{ subject: 's1', rows: { p1: { a: 20, b: 20, e: 60 }, p2: { a: 10, b: 10, e: 30 }, p3: { a: 10, b: 10, e: 30 } } }, { subject: 's2', rows: { p1: { a: 1, b: 1, e: 1 }, p2: { a: 15, b: 15, e: 50 } } }];

test('Bright Hills: scale, no subject position', () => {
  const g = load('bright-hills');
  assert.equal(g.gr(69)[1], 'B'); assert.equal(g.gr(70)[1], 'A'); assert.equal(g.gr(29)[2], 'Poor');
  const p = g.compute(cls, L, sheets, [], { term: 'First' });
  assert.equal(p[0].rows[0].pos, undefined); assert.equal(p[0].obtainable, 200);
});
test('Treasure Crest: B+ band, remarks, subject positions with ties', () => {
  const g = load('treasure-crest');
  assert.deepEqual([g.gr(91)[1], g.gr(90)[1], g.gr(71)[1], g.gr(70)[1], g.gr(60)[1], g.gr(59)[1], g.gr(40)[1], g.gr(29)[1]], ['A', 'B+', 'B+', 'B', 'B', 'C', 'D', 'F']);
  assert.equal(g.gr(35)[2], 'Fair'); assert.equal(g.gr(10)[2], 'Fail');
  const p = g.compute(cls, L, sheets, [], { term: 'First' });
  assert.deepEqual(p.map(x => x.rows[0].pos), [1, 2, 2]);
  assert.equal(p[0].report.fees.next, undefined);
});
test('Unknown school is rejected', () => {
  const { spawnSync } = require('node:child_process');
  const r = spawnSync(process.execPath, ['-e', "require('./src/school')"], { cwd: __dirname + '/..', env: { ...process.env, SCHOOL: 'nope' } });
  assert.notEqual(r.status, 0);
});

test('signature route accepts only small PNG/JPEG data URLs', async () => {
  const school = load('treasure-crest') && require('../src/school');
  assert.equal(school.features.signature, true);
  const src = require('node:fs').readFileSync(require.resolve('../src/routes/signature.routes.js'), 'utf8');
  const re = new RegExp(src.match(/const VALID = \/(.*)\/;/)[1]);
  assert.ok(re.test('data:image/png;base64,iVBORw0KGgo='));
  assert.ok(re.test('data:image/jpeg;base64,/9j/4AAQ'));
  assert.ok(!re.test('data:image/svg+xml;base64,PHN2Zz4='));
  assert.ok(!re.test('data:text/html;base64,PGh0bWw+'));
  assert.ok(!re.test('https://evil.example/x.png'));
});
