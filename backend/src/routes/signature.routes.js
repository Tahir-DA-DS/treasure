// Head master's signature: admin uploads and removes it; management can see it (it prints on the sheets).
const express = require('express');
const api = express.Router();
const { Cfg } = require('../models');
const school = require('../school');
const { E, h } = require('../lib/errors');
const { need } = require('../lib/permissions');
const { current } = require('../services/signature');

const MAX_LENGTH = 300000;                                   // about 220 KB of image
const VALID = /^data:image\/(png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/;   // images only (no SVG: it can carry scripts)
const on = (q, r, next) => school.features.signature ? next() : next(E(404, 'This school does not use a signature image'));

api.get('/signature', on, need('admin', 'management'), h(async (q, r) => r.json({ image: await current() })));
api.put('/signature', on, need('admin'), h(async (q, r) => {
  const image = String(q.body.image || '');
  if (image.length > MAX_LENGTH) throw E(400, 'The signature image is too large. Use a smaller picture.');
  if (!VALID.test(image)) throw E(400, 'The signature must be a PNG or JPEG image');
  await Cfg.findByIdAndUpdate('signature', { v: image }, { upsert: true });
  r.json({ image });
}));
api.delete('/signature', on, need('admin'), h(async (q, r) => { await Cfg.findByIdAndDelete('signature'); r.json({ image: '' }); }));

module.exports = api;
