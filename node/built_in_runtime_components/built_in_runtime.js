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

