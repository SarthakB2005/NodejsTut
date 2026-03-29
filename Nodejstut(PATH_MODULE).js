const path = require('path');

// console.log(path.sep);

const filepath = path.join('/Home/','content','Sarhtak.txt');
console.log(filepath);

const base = path.basename(filepath);
console.log(base);

const pathdir = path.resolve(__dirname);
console.log(pathdir);

console.log('Directory using path.dirname():', path.dirname(__filename));