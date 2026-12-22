// Copies the pinned browser libraries from node_modules into lib/.
// Run: npm ci --ignore-scripts && npm run vendor
const fs=require('fs'),path=require('path');
const files={
  'three.min.js':'three/build/three.min.js',
  'jszip.min.js':'jszip/dist/jszip.min.js',
  'mammoth.browser.min.js':'mammoth/mammoth.browser.min.js',
  'xlsx.full.min.js':'@e965/xlsx/dist/xlsx.full.min.js',
  'pdf.min.mjs':'pdfjs-dist/legacy/build/pdf.min.mjs',
  'pdf.worker.min.mjs':'pdfjs-dist/legacy/build/pdf.worker.min.mjs'
};
fs.mkdirSync(path.join(__dirname,'lib'),{recursive:true});
for(const [to,from] of Object.entries(files)) fs.copyFileSync(path.join(__dirname,'node_modules',from),path.join(__dirname,'lib',to));
