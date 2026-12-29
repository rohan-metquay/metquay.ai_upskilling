const buf = Buffer.from("hI!", "UTF-8");
console.log(buf);
console.log(buf.length);
console.log(buf[0]);
console.log(buf.toString());

const fs = require("node:fs");
fs.writeFileSync("big.txt","a line of text\n".repeat(100000));

async function countBytes(file){
    let total = 0;
    for await(const chunk of fs.createReadStream(file)){
            total += chunk.length;
    }

    return total;
}

countBytes("big.txt").then((n) => console.log(n, "bytes"));

// const path = require("node:path");
// const dir = path.join(__dirname, "notes");

// fs.mkdir(dir, { recursive: true });  // create folder (no error if it exists

// const file = path.join(dir, "big.txt");
// fs.appendFile(file, "Appended line!!\n");
// fs.writeFile(file, "wrote to a file");
// const read = fs.readFile(file);
// fs.rename(file, path.join(dir, "done.txt"));    - rename or move 
// fs.copyFile(path.join(dir, "done.txt"), path.join(dir, "backup.txt"));
// fs.rm(dir, { recursive: true, force: true });  - delete folder and contents

async function readJson(file, fallback){
    try{
        return JSON.parse(await fs.readFile(file, "utf-8"));
    }
    catch(err){
        if(err.code == "ENOENT") return fallback;
        throw err;
    }
}

const reminder = setTimeout(() => console.log("Logging..."), 1000);
const reminderEnd = setTimeout(() => console.log("Logged :)"), 2000);

const start = Date.now();
setTimeout(() => console.log(`Fired after ${Date.now() - start} ms`), 1000);

function divide(a, b, callback){
    setImmediate(() => {
        if(b == 0) return callback(new Error("Divide by Zero error!"));
        callback(null, a / b);
    });
}

divide(10, 2, (err, result) => {
  if (err) return console.error(err.message);
  console.log(result);                 
});

divide(2, 0, (err) => console.error(err.message));
