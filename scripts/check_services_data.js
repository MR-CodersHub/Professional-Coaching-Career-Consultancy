const fs = require('fs');

const js = fs.readFileSync('js/service-detail.js', 'utf8');

// evaluate or extract the keys
const match = js.match(/const SERVICES_DETAIL_DATA = {([\s\S]*?)};\s*\/\* Aliases/);
if (match) {
  const objText = match[0];
  console.log('Found SERVICES_DETAIL_DATA length:', objText.length);
}

// Check aliases
const aliasMatch = js.match(/const SERVICE_ALIASES = {([\s\S]*?)};/);
if (aliasMatch) {
  console.log('Aliases:\n', aliasMatch[0]);
}

// Let's list the top-level keys in SERVICES_DETAIL_DATA
const topKeys = js.match(/'[a-z0-9\-]+':\s*{[\s\S]*?id:\s*'([a-z0-9\-]+)'/g);
console.log('Top keys found:', topKeys ? topKeys.map(k => k.split(':')[0].replace(/'/g, '').trim()) : 'none');
