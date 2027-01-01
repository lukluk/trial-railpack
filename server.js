const text = require('fs').readFileSync('built.json', 'utf8')
console.log('start', text)
require('http').createServer((_, r) => r.end(text)).listen(process.env.PORT)
