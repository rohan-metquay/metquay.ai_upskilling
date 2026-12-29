const http = require("node:htp");
const server = http.createServer((req, res) => {
    console.log(`${req.method} and ${req.url}`);
    res.statusCode = 200;
    res.setHeader("Content-type", "json");
    res.end("Hello, this response is ending :)");
});
