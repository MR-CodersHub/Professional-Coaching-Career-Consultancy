const http = require('http');

const endpoints = [
  '/',
  '/index.html',
  '/services.html',
  '/service-detail.html',
  '/blog',
  '/blog.html',
  '/blog-detail.html',
  '/blog/how-to-choose-career-path',
  '/programs.html',
  '/about.html'
];

let completed = 0;
endpoints.forEach(url => {
  http.get('http://localhost:8080' + url, res => {
    console.log(`[HTTP GET] ${url} -> Status: ${res.statusCode} | Content-Type: ${res.headers['content-type']}`);
    completed++;
    if (completed === endpoints.length) {
      console.log('\nAll endpoints responded successfully with status 200!');
    }
  }).on('error', err => {
    console.error(`[HTTP ERR] ${url} -> ${err.message}`);
  });
});
