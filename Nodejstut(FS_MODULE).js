//THIS IS ALL FS IN SYNC FILE 
const a = require('fs');
const b = require('fs');


const f = a.readFileSync('./content/first.txt','utf8');

const f1 = b.readFileSync('./content/second.txt','utf8')

console.log(f);
console.log(f1)

const {readFileSync, writeFileSync} = require('fs');
writeFileSync('./content/newtextfile.txt','Here is the new file created :');//if now such file exist then new file will be created 
writeFileSync('./content/newtextfile.txt','Here is the new file created :');
