const fs = require('fs');
const css = fs.readFileSync('public/assets/css/socialv.css', 'utf8');

const regex = /\.content(?:-page|-inner)[^{]*\{[^}]*\}/g;
let match;
while ((match = regex.exec(css)) !== null) {
  console.log(match[0]);
}

const mediaRegex = /@media[^{]+\{([\s\S]*?})\s*}/g;
// Just find content-page generally
const lines = css.split('}');
for (let line of lines) {
    if (line.includes('content-page')) {
        console.log(line + '}');
    }
}
