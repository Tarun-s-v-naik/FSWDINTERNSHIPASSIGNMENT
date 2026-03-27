const http = require('http');

// Create server
const server = http.createServer((req, res) => {

    // Set response header
    res.writeHead(200, { 'Content-Type': 'text/plain' });

    // Routing
    if (req.url === '/') {
        res.end("Welcome to Home Page 🚀");
    } 
    else if (req.url === '/about') {
        res.end("This is About Page");
    } 
    else if (req.url === '/contact') {
        res.end("Contact us at support@example.com");
    } 
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end("404 Page Not Found ❌");
    }
});

// Port
const PORT = 3000;

// Start server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});