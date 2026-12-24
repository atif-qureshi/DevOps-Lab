const fs = require('node:fs');
const { renderPage } = require('../app/controllers/portfolioController');

fs.mkdirSync('dist/css', { recursive: true });

const pages = {
  '/': 'index.html',
  '/about': 'about.html',
  '/projects': 'projects.html',
  '/contact': 'contact.html'
};

for (const [route, file] of Object.entries(pages)) {
  let html = renderPage(route);

  for (const [path, target] of Object.entries(pages)) {
    html = html.replaceAll(`href="${path}"`, `href="./${target}"`);
  }

  html = html.replaceAll('href="/css/style.css"', 'href="./css/style.css"');
  fs.writeFileSync(`dist/${file}`, html);
}

fs.copyFileSync('public/css/style.css', 'dist/css/style.css');
console.log('Static portfolio built successfully.');