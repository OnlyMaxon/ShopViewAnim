const fs = require('fs');
const path = require('path');

function read(rel) {
  return fs.readFileSync(path.join(__dirname, '..', rel), 'utf8');
}

const results = [];

try {
  const html = read('index.html');
  const js = read('script.js');
  const css = read('styles.css');

  // Check: html has lang attribute on <html>
  results.push({
    name: 'HTML lang attribute',
    ok: /<html[^>]*\blang=/.test(html),
    info: 'Checks that <html> has a lang attribute.'
  });

  // Check: meta description
  results.push({
    name: 'Meta description',
    ok: /<meta[^>]*name=["']description["'][^>]*>/.test(html),
    info: 'Checks presence of meta description.'
  });

  // Check: script tag uses defer
  results.push({
    name: 'Script defer',
    ok: /<script[^>]*src=["']script\.js["'][^>]*defer/.test(html),
    info: 'Ensures script.js is loaded with defer.'
  });

  // Check: buttons have type attribute (warn if any button without type)
  const buttonsWithoutType = (html.match(/<button(?![^>]*\btype=)/g) || []).length + (js.match(/<button(?![^>]*\btype=)/g) || []).length;
  results.push({
    name: 'Buttons have type',
    ok: buttonsWithoutType === 0,
    info: buttonsWithoutType === 0 ? 'All buttons have type attribute.' : `${buttonsWithoutType} <button> without type detected.`
  });

  // Check: script.js is wrapped in an IIFE and uses strict + DOMContentLoaded
  const hasUseStrict = /'use strict'|"use strict"/.test(js);
  const hasIIFE = /\(function\s*\(\)\s*\{/.test(js) || /\(function\s*\(.*\)\s*\{/.test(js);
  const hasDOMContent = /DOMContentLoaded/.test(js);
  results.push({ name: 'JS: "use strict"', ok: hasUseStrict, info: 'Checks for use strict in script.js' });
  results.push({ name: 'JS: IIFE wrapper', ok: hasIIFE, info: 'Checks script.js is wrapped in an IIFE' });
  results.push({ name: 'JS: DOMContentLoaded', ok: hasDOMContent, info: 'Checks script waits for DOMContentLoaded' });

  // CSS checks
  results.push({ name: 'CSS: focus-visible', ok: /:focus-visible/.test(css), info: 'Checks for focus-visible rule' });
  results.push({ name: 'CSS: prefers-reduced-motion', ok: /prefers-reduced-motion/.test(css), info: 'Checks for reduced motion support' });
  results.push({ name: 'CSS: button layout for ripple', ok: /button\s*\{[^}]*position:\s*relative;[^}]*overflow:\s*hidden;[^}]*\}/s.test(css), info: 'Checks button positioning for ripple effect' });

  // Basic result summary
  console.log('\nQuick-check results:\n');
  let failed = 0;
  results.forEach(r => {
    const status = r.ok ? 'PASS' : 'FAIL';
    if (!r.ok) failed++;
    console.log(`${status} - ${r.name} - ${r.info}`);
  });

  if (failed === 0) {
    console.log('\nAll quick-checks passed.');
    process.exitCode = 0;
  } else {
    console.log(`\n${failed} check(s) failed.`);
    process.exitCode = 2;
  }

} catch (err) {
  console.error('Error running quick-check:', err);
  process.exitCode = 3;
}
