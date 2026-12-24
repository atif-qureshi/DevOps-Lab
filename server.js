const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { renderPage } = require('./app/controllers/portfolioController');

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/css/style.css') {
    res.writeHead(200, { 'Content-Type': 'text/css; charset=utf-8' });
    return res.end(fs.readFileSync(path.join(__dirname, 'public/css/style.css')));
  }
  const html = renderPage(pathname);
  if (html === null) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Page not found');
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

const port = Number(process.env.PORT || 8080);
server.listen(port, () => console.log('Portfolio running at http://localhost:' + port));
