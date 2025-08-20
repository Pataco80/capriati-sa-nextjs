// check-caret-deps.js
const fs = require('fs');
const path = require('path');
const CRITICAL_PACKAGES = require('./critical-packages');

const pkgPath = path.resolve(__dirname, '../package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

let hasError = false;

CRITICAL_PACKAGES.forEach(dep => {
  const version =
    (pkg.dependencies && pkg.dependencies[dep]) ||
    (pkg.devDependencies && pkg.devDependencies[dep]);
  if (version && !version.startsWith('^')) {
    console.error(
      `❌ La dépendance critique "${dep}" doit avoir un caret (^) devant la version (actuellement "${version}")`
    );
    hasError = true;
  }
});

if (hasError) {
  process.exit(1);
} else {
  console.log('✅ Toutes les dépendances critiques sont sécurisées avec un caret.');
}
