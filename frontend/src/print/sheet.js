// Builds one pupil's result sheet as DOM. The school's config says which template to use.
// Data comes ready-calculated from the server (/classes/:id/results).
import { school } from '../school.js';
import { buildBrightHills } from './templates/brightHills.js';
import { buildTreasureCrest } from './templates/treasureCrest.js';

const templates = { brightHills: buildBrightHills, treasureCrest: buildTreasureCrest };
export const buildSheet = (pupil, cls, term, opts) => templates[school.template](pupil, cls, term, opts);
