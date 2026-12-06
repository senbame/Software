const fs = require('fs');
const path = require('path');

const directory = path.join(__dirname, '..', 'htdocs', 'i18n');
const languages = ['kk', 'ru', 'en'];

function readKeys(file) {
  const data = JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8'));
  return new Set(Object.keys(data));
}

const keySets = Object.fromEntries(languages.map(language => [language, readKeys(`${language}.json`)]));
const reference = keySets.en;
let failed = false;

for (const language of languages) {
  const missing = [...reference].filter(key => !keySets[language].has(key));
  const extra = [...keySets[language]].filter(key => !reference.has(key));
  if (missing.length || extra.length) {
    failed = true;
    console.error(`${language}.json: missing=${missing.join(', ') || 'none'}; extra=${extra.join(', ') || 'none'}`);
  }
}

if (failed) process.exit(1);
console.log(`Translation keys match across ${languages.join(', ')} (${reference.size} keys).`);
