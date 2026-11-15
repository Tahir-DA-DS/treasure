// The active school's settings. Chosen by the SCHOOL env variable (default bright-hills), loaded once, checked at start.
const { SCHOOL } = require('./config');

let school;
try { school = require(`../schools/${SCHOOL}.js`); } catch (e) {
  console.error(`Unknown school "${SCHOOL}". Add backend/schools/${SCHOOL}.js or fix the SCHOOL variable.`); process.exit(1);
}

function check(s) {
  const bad = m => { throw new Error(`schools/${SCHOOL}.js: ${m}`); };
  if (s.id !== SCHOOL) bad('id must match the file name');
  if (!s.name) bad('name is missing');
  const { a, b, e, total } = s.marks || {}; if (![a, b, e].every(Number.isInteger) || a + b + e !== total) bad('marks a + b + e must equal total');
  if (!Array.isArray(s.grades) || !s.grades.length || s.grades[s.grades.length - 1][0] !== 0) bad('grades must be sorted high to low and end at 0');
  s.grades.forEach((g, i) => { if (i && g[0] >= s.grades[i - 1][0]) bad('grades must be sorted high to low'); });
  if (!['brightHills', 'treasureCrest'].includes(s.template)) bad('unknown template');
  if (!Array.isArray(s.behaviour) || s.behaviour.length !== 5) bad('behaviour needs exactly 5 items');
  for (const [lvl, ...names] of s.classes) if (!s.subjects[lvl] || !names.length) bad('classes/subjects missing for ' + lvl);
}
check(school);

// What the browser may know (no secrets here).
const { classes, subjects, ...pub } = school;
module.exports = school;
module.exports.public = pub;
