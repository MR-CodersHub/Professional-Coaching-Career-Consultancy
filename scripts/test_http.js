const http = require('http');

http.get('http://localhost:8080/coaches.html', (res) => {
  console.log('Status code:', res.statusCode);
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Response length:', data.length);
    console.log('Includes hero:', data.includes('id="hero"'));
    console.log('Includes expertise:', data.includes('id="coaching-expertise"'));
    console.log('Includes roster:', data.includes('id="coaches-roster"'));
    console.log('Includes difference:', data.includes('id="mentorship-difference"'));
    console.log('Includes journey:', data.includes('id="mentorship-journey"'));
    console.log('Includes stories:', data.includes('id="success-stories"'));
    console.log('Includes programs:', data.includes('id="programs-overview"'));
    console.log('Includes cta:', data.includes('id="coaches-final-cta"'));
  });
}).on('error', (err) => console.error('HTTP Error:', err.message));
