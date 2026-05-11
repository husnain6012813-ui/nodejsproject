const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`
    <html>
    <body style="background:#1e272e;color:white;
    font-family:Verdana;text-align:center">
    <h1 style="color:#f8c291;margin-top:80px">
    Ali Raza Node Server</h1>
    <p style="font-size:20px">NodeJS Running in Docker!</p>
    <p style="font-size:16px">Developer: Ali Raza</p>
    <p style="color:#f8c291">
    github.com/aliraza691424-cmyk</p>
    </body>
    </html>`);
});

server.listen(3000, () => {
    console.log('Ali Raza Server running on port 3000');
});
