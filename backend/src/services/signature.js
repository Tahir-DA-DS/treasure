// The head master's signature image (a small PNG/JPEG data URL kept as a setting). Only for schools that turn the feature on.
const { Cfg } = require('../models');
const school = require('../school');

exports.current = async () => (school.features.signature ? ((await Cfg.findById('signature')) || {}).v || '' : '');
