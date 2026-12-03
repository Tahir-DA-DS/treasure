// Everything that makes this school different from another. The code reads this file; it never hard-codes a school.
// Printed by the 'brightHills' sheet template (frontend/src/print/templates/brightHills.js).
module.exports = {
  id: 'bright-hills',
  name: 'Bright Hills Academy',
  shortName: 'BH Results',
  tagline: 'CRECHE, NURSERY, PRIMARY & SECONDARY SCHOOL',
  address: '30 Hussein Mansur Crescent, APC 1 Quarters Suleja, Niger State',
  phones: '+2348103668136, +2347013303424',
  email: 'academybrighthills@gmail.com',
  motto: 'Grooming Talents for a Brighter Future',
  template: 'brightHills',
  theme: { primary: '#2e7d32', accent: '#2e7d32', paper: '#ffffff' },
  admPlaceholder: 'David Steven, BHA/20/0014\nMary John, BHA/20/0015',
  backupPrefix: 'bright-hills-backup',

  termFields: ['term', 'session', 'open', 'resumed', 'vacated', 'resumption', 'date'],   // which term settings the sheet uses
  currency: '',

  marks: { a: 20, b: 20, e: 60, total: 100 },
  // [minimum total, letter, remark, range label shown on the sheet]
  grades: [[70, 'A', 'Excellent', '70-100'], [60, 'B', 'Very Good', '60-69'], [50, 'C', 'Good', '50-59'], [40, 'D', 'Credit', '40-49'], [30, 'E', 'Fair', '30-39'], [0, 'F', 'Poor', 'Below 30']],
  behaviour: ['Attentiveness', 'Honesty', 'Neatness', 'Cooperation with others', 'Attitude to Academic work'],

  features: {
    signature: false,
    fees: false,              // fees summary on the sheet (admin enters)
    subjectPosition: false,   // position in each subject
    attendanceLabel: 'Days attended',
    showPosition: 'setting',  // 'setting' = follows the Term switch; 'always'
    statusLevels: ['secondary'], // levels where the pupil gets a Promoted/Repeated status
  },

  classes: [['nursery', 'Nursery 1', 'Nursery 2', 'Nursery 3'], ['primary', 'Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6'], ['secondary', 'JSS 1', 'JSS 2', 'JSS 3', 'SS 1', 'SS 2', 'SS 3']],
  subjects: {
    nursery: ['English Studies', 'Mathematics', 'Poem/Rhymes', 'Art/Craft', 'Phonics', 'Social Habit', 'Computer', 'Basic Science', 'Moral Habit', 'Primary Health Edu.', 'Hand Writing', 'Quantitative Reasoning', 'Verbal Reasoning', 'Religion', 'K.U.W', 'P.S.E.D', 'P.L.S'],
    primary: ['English Studies', 'Mathematics', 'Agricultural Science', 'Physical Health Education', 'Quantitative', 'Verbal Reasoning', 'Hand Writing', 'I.R.S/C.R.S', 'Computer Science', 'Social Studies', 'Home Economics', 'Civic Education', 'Basic Science', 'Creative Art', 'History', 'Phonics'],
    secondary: ['Mathematics', 'English Language', 'Agric. Science', 'Basic Science', 'Basic Technology', 'Civic Education', 'CCA', 'History', 'Home Economics', 'Physical Health Education', 'Social Studies', 'Business Studies', 'ICT', 'Religion (IRS/CRS)'],
  },
};
