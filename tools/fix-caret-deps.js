// fix-caret-deps.js
const fs = require('fs');
const path = require('path');
const CRITICAL_PACKAGES = require('./critical-packages');

const pkgPath = path.resolve(__dirname, '../package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

let changed = false;

['dependencies', 'devDependencies'].forEach(depType => {
  if (pkg[depType]) {
    CRITICAL_PACKAGES.forEach(dep => {
      if (
        typeof pkg[depType][dep] === 'string' &&
        pkg[depType][dep].startsWith('^')
      ) {
        pkg[depType][dep] = pkg[depType][dep].slice(1);
        changed = true;
        console.log(`🔒 Version fixée pour ${dep} : ${pkg[depType][dep]}`);
      }
    });
  }
});

if (changed) {
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
  console.log('✅ Les dépendances critiques ont été fixées sans ^');
} else {
  console.log('Aucune dépendance critique à corriger.');
}
