const http = require('http');

const server = http.createServer((req, res)=> {
    // console.log(req, 'req');
    const url = req.url;
    if(url === '/') {
        res.writeHead(200, {"content-type": 'text/plain'});
        res.end('Home Page');
    } else if(url === '/projects'){
        res.writeHead(200, {"content-type": 'text/plain'});
        res.end('Project page');
    } else {
        res.writeHead(404, {"content-type": 'text/plain'});
        res.end('Not found page');
    }
})

const port = 3000;
server.listen(port, () => {
    console.log(`Server is listening on port ${port}`)
});