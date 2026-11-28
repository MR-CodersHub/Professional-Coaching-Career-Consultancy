const fs = require('fs');

const html = fs.readFileSync('services.html', 'utf8');
const lines = html.split('\n');

const badgeIndices = [116, 180, 366, 504, 568, 627, 661, 759, 957, 1050];

badgeIndices.forEach(idx => {
  console.log(`\n--- Around line ${idx} ---`);
  for (let i = Math.max(0, idx - 2); i <= Math.min(lines.length - 1, idx + 4); i++) {
    console.log(`${i+1}: ${lines[i]}`);
  }
});
