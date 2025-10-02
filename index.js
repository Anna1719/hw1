const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

const server = http.createServer((req, res) => {
    let filePath = '';
    
    switch (req.url) {
        case '/':
            filePath = path.join(__dirname, 'index.html');
            break;
        case '/about':
            filePath = path.join(__dirname, 'about.html');
            break;
        case '/contact-me':
            filePath = path.join(__dirname, 'contact-me.html');
            break;
        default:
            filePath = path.join(__dirname, '404.html');
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            fs.readFile(path.join(__dirname, '404.html'), (err404, data404) => {
                if (err404) {
                    res.writeHead(404, { 'Content-Type': 'text/plain' });
                    res.end('404 - Page Not Found');
                } else {
                    res.writeHead(404, { 'Content-Type': 'text/html' });
                    res.end(data404);
                }
            });
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});