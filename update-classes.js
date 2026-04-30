import fs from 'fs';

let content = fs.readFileSync('index.html', 'utf-8');

// Replace hex colors with semantic tokens
content = content.replace(/\[#fcf9f8\]/g, 'surface');
content = content.replace(/\[#1c1b1b\]/g, 'on-surface');
content = content.replace(/\[#8d4930\]/g, 'primary');
content = content.replace(/\[#5f5e5e\]/g, 'secondary');
content = content.replace(/\[#d9c2ba\]/g, 'outline-variant');
content = content.replace(/\[#f0eded\]/g, 'surface-container');

// Replace rounded corners
content = content.replace(/rounded-md/g, 'rounded-none');
content = content.replace(/rounded-full/g, 'rounded-none');

fs.writeFileSync('index.html', content);
console.log('Done');
