// Genera presentacion.html (con la fuente incrustada) y el PDF.
// Uso: node tools/build.js ["Nombre Apellido Carné"]
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const raiz = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(raiz, 'src', 'presentacion.src.html'), 'utf8');
const fuente = fs.readFileSync(path.join(__dirname, 'montserrat-latin.woff2')).toString('base64');
const html = src.replace('__MONTSERRAT_BASE64__', fuente);
const salidaHtml = path.join(raiz, 'presentacion.html');
fs.writeFileSync(salidaHtml, html);
fs.writeFileSync(path.join(raiz, 'index.html'), html); // para GitHub Pages
console.log('HTML:', salidaHtml);

const nombre = process.argv[2] || 'Nombre Apellido Carné';
const salidaPdf = path.join(raiz, `${nombre}-Presentación Práctica.pdf`);
const chrome = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find(fs.existsSync);

execFileSync(chrome, [
  '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
  '--run-all-compositor-stages-before-draw', '--virtual-time-budget=5000',
  `--print-to-pdf=${salidaPdf}`,
  'file:///' + salidaHtml.replace(/\\/g, '/'),
], { stdio: 'inherit' });
console.log('PDF:', salidaPdf);
