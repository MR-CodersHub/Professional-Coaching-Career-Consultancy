const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  let reqPath = urlPath === '/' ? '/index.html' : urlPath;

  // Handle static assets requested under nested routes (e.g. /programs/css/...)
  if (urlPath.includes('/css/')) {
    reqPath = '/css/' + urlPath.split('/css/')[1];
  } else if (urlPath.includes('/js/')) {
    reqPath = '/js/' + urlPath.split('/js/')[1];
  } else if (urlPath.includes('/assets/')) {
    reqPath = '/assets/' + urlPath.split('/assets/')[1];
  } else if (urlPath.startsWith('/programs/') && !path.extname(urlPath)) {
    reqPath = '/program-detail.html';
  } else if ((urlPath.startsWith('/services/') || urlPath.startsWith('/service/')) && !path.extname(urlPath)) {
    reqPath = '/service-detail.html';
  } else if (urlPath.startsWith('/blog/') && !path.extname(urlPath)) {
    reqPath = '/blog-detail.html';
  } else if (urlPath === '/programs') {
    reqPath = '/programs.html';
  } else if (urlPath === '/services' || urlPath === '/service') {
    reqPath = '/services.html';
  } else if (urlPath === '/blog') {
    reqPath = '/blog.html';
  } else if (urlPath === '/contact') {
    reqPath = '/contact.html';
  }

  let filePath = path.join(__dirname, reqPath);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`CareerSpring server running at http://localhost:${PORT}/`);
});
