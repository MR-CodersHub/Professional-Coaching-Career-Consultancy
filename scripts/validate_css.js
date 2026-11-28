const fs = require('fs');

const css = fs.readFileSync('css/responsive.css', 'utf8');

// Check for unclosed comments, braces, quotes
let openBraces = 0;
let inComment = false;
let errors = [];

for (let i = 0; i < css.length; i++) {
  if (!inComment && css[i] === '/' && css[i+1] === '*') {
    inComment = true;
    i++;
  } else if (inComment && css[i] === '*' && css[i+1] === '/') {
    inComment = false;
    i++;
  } else if (!inComment) {
    if (css[i] === '{') openBraces++;
    if (css[i] === '}') {
      openBraces--;
      if (openBraces < 0) errors.push(`Negative brace at pos ${i}`);
    }
  }
}

console.log('Unclosed braces at end:', openBraces);
console.log('Errors:', errors);
