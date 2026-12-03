// Treasure Crest Standard Academy. Printed by the 'treasureCrest' template (maroon and gold, Bright Hills style border).
module.exports = {
  id: 'treasure-crest',
  name: 'Treasure Crest Standard Academy',
  shortName: 'TCSA Results',
  tagline: '',
  address: 'Plot 8 Abdullaziz Street Zone 2, Dutse Baupma, Abuja',
  phones: '08168520302',
  email: '',
  motto: 'Raising Treasures for God & Humanity',
  template: 'treasureCrest',
  theme: { primary: '#780404', accent: '#c9971c', paper: '#fdfbee' },
  admPlaceholder: 'David Steven, TCSA/25/0014\nMary John, TCSA/25/0015',
  backupPrefix: 'treasure-crest-backup',

  termFields: ['term', 'session', 'open', 'resumed', 'vacated', 'resumption', 'date'],
  currency: '₦',

  marks: { a: 20, b: 20, e: 60, total: 100 },
  // B+ and B both read "Very Good" until the school says otherwise.
  grades: [[91, 'A', 'Excellent', '91 - 100'], [71, 'B+', 'Very Good', '71 - 90'], [60, 'B', 'Very Good', '60 - 70'], [50, 'C', 'Good', '50 - 59'], [40, 'D', 'Pass', '40 - 49'], [30, 'E', 'Fair', '30 - 39'], [0, 'F', 'Fail', 'BELOW 30']],
  behaviour: ['Attentiveness', 'Honesty', 'Neatness', 'Cooperation with others', 'Attitude to Academic work'],

  features: {
    signature: true,          // head master's signature image (admin uploads in Approve, Term settings)
    fees: false,              // true = admin enters fees and they print on the sheet
    subjectPosition: true,
    attendanceLabel: 'Times absent',
    showPosition: 'setting',   // follows the Term switch, same as Bright Hills
    statusLevels: [],
  },

  classes: [['nursery', 'Nursery 1', 'Nursery 2', 'Nursery 3'], ['primary', 'Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6'], ['secondary', 'JSS 1', 'JSS 2', 'JSS 3', 'SS 1', 'SS 2', 'SS 3']],
  subjects: (() => {
    const s = ['English Language', 'Phonics', 'Mathematics', 'Basic Science', 'Agricultural Science', 'Religion', 'Social Studies', 'Handwriting', 'Physical & Health Education', 'CCA', 'Home Economics', 'Computer Science', 'Civic Education', 'French', 'Security Education', 'Basic Technology', 'Verbal Reasoning', 'Quantitative Reasoning'];
    return { nursery: s, primary: s, secondary: s };
  })(),
};
