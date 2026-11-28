const fs = require('fs');
const transcript = fs.readFileSync('C:/Users/selva/.gemini/antigravity/brain/f6be0d84-8d6f-44aa-8c24-b6b66ea0653e/.system_generated/logs/transcript.jsonl', 'utf8');

const lines = transcript.split('\n');
console.log('Total transcript lines:', lines.length);
lines.forEach((l, i) => {
  if (l.includes('grad-cap') || l.includes('Grad Cap') || l.includes('floating icon') || l.includes('floating') || l.includes('animation')) {
    try {
      const data = JSON.parse(l);
      if (data.type === 'user_message' || (data.content && data.content.includes('USER'))) {
        console.log(`User/Important Line ${i}:`, l.substring(0, 300));
      }
    } catch(e) {}
  }
});
