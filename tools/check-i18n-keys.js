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

const htdocs = path.join(__dirname, '..', 'htdocs');

const referencedKeys = new Set();
for (const entry of fs.readdirSync(htdocs, { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith('.html')) {
    const html = fs.readFileSync(path.join(htdocs, entry.name), 'utf8');
    for (const match of html.matchAll(/\bdata-i18n(?:-[\w-]+)?=["']([^"']+)["']/gi)) {
      referencedKeys.add(match[1]);
    }
  }
}

const jsDir = path.join(htdocs, 'js');
for (const file of fs.readdirSync(jsDir).filter(name => name.endsWith('.js'))) {
  const code = fs.readFileSync(path.join(jsDir, file), 'utf8');
  for (const match of code.matchAll(/["']([A-Za-z][\w-]*(?:\.[A-Za-z0-9_-]+)+)["']/g)) {
    if (!/\.(html|css|js|json)$/i.test(match[1])) referencedKeys.add(match[1]);
  }
}

const missingReferences = [...referencedKeys].filter(key => !reference.has(key)).sort();
if (missingReferences.length) {
  failed = true;
  console.error(`Undefined i18n keys referenced by HTML/JS: ${missingReferences.join(', ')}`);
}

if (failed) process.exit(1);
console.log(`Translation keys match across ${languages.join(', ')} (${reference.size} keys).`);
