
/*
Name: Paul Vincent M. Pavo
Section: IV-BSIT-B
Activity: N4 - HTTP Server
Date: November 30, 2026
*/

const http = require("http");

const PORT = 8000;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");

    if (req.url === "/") {
        res.writeHead(200);
        res.end(`
            <h1>Welcome to My HTTP Server!</h1>
            <p>Name: Paul Vincent M. Pavo</p>
            <p>Section: IV-BSIT-B</p>
            <p>This is the home page.</p>
        `);
    } 
    
    else if (req.url === "/about") {
        res.writeHead(200);
        res.end(`
            <h1>About Me</h1>
            <p>Hello pu! I'm Paul Vincent Pavo.</p>
            <p>I am a fourth-year BSIT student.</p>
            <p>My favorite color is green.</p>
            <p>I like watching anime.</p>
        `);
    } 
    
    else if (req.url === "/contact") {
        res.writeHead(200);
        res.end(`
            <h1>Contact</h1>
            <p>You can contact me through my school email or phone number.</p>
            <p>School email: 23ln5668_ms@psu.edu.ph.</p>
            <p>Phone number: 09673217892</p>

        `);
    } 
    
    else {
        res.writeHead(404);
        res.end(`
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
        `);
    }
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
