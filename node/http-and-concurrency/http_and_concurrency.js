const http = require("node:htp");
const server = http.createServer((req, res) => {
    console.log(`${req.method} and ${req.url}`);
    res.statusCode = 200;
    res.setHeader("Content-type", "json");
    res.end("Hello, this response is ending :)");
});

http.createServer((req, res) => {
    const url = new URL(req.url, `https://${req.headers.host}`);
    const city = url.searchParams.get("city");

    if(req.method === "GET" && url.pathname === "/users"){
        return res.end(`List users ${city ? " in" + city : ""}\n`);
    }

    res.statusCode = 404;
    res.end("Not Found\n");
}).listen(3000);

const user = { id: 1, name: "Rohan", skills: ["js", "node"], active: true };
const text = JSON.stringify(user);
console.log(text);

const obj = JSON.parse(text);
console.log(obj);