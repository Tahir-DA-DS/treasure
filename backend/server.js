// Entry point: connect to MongoDB, seed the first admin, start listening.
const mongoose = require('mongoose');
const dns = require('dns');
// dns.setServers(["1.1.1.1", "8.8.8.8"]);
const { MONGODB_URI, PORT, DNS_SERVERS } = require('./src/config');

// Some networks refuse the DNS lookup Atlas needs (querySrv ECONNREFUSED). Setting DNS_SERVERS in .env bypasses them.
if (DNS_SERVERS.length) dns.setServers(DNS_SERVERS);
const app = require('./src/app');
const seedAdmin = require('./src/bootstrap');

mongoose.connect(MONGODB_URI)
  .then(seedAdmin)
  .then(() => app.listen(PORT, () => console.log('API listening on', PORT)))
  .catch(e => { console.error('Startup failed:', e.message);
    if (/querySrv|ENOTFOUND|ECONNREFUSED/.test(e.message)) console.error('Hint: your DNS cannot find the database address. Add DNS_SERVERS=8.8.8.8,1.1.1.1 to backend/.env, or use the non-SRV (mongodb://) connection string from Atlas.'); process.exit(1); });
