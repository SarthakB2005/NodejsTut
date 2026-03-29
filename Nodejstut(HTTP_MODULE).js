const http = require('http')

const server = http.createServer((req,res) => {
    if(req.url === '/'){
        res.end('WELCOME TO HOEMPAGE')
    }
    if(req.url ==='/about'){
        res.end('Sarthak Benodkar')
    }
    res.end("OOPS")
    res.write("This is the homepage")
    res.end()
})
server.listen(5000)