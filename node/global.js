console.log(__filename);
console.log(__dirname);
console.log(process.cwd());

process.env.API_KEY = "hehe";
process.env.PORT = 9090;

const port = process.env.PORT;
const apiKey = process.env.API_KEY;

console.log(port, apiKey);

if(!apiKey){
    console.log("API key not set");
    process.exit(1);
}

console.log(process.version);
console.log(process.platform);

const fs = require("node:fs");
const os = require("node:os");
 
fs.writeFileSync("note.txt", "Written by Node.js");
console.log(fs.readFileSync("note.txt", "utf8"));
console.log(globalThis == global);
