//! Part 1: Node.js Core Modules
import path from "path";
import fs from "fs";
import os from "os";
import zlib from "zlib";
import events from "events";
import stream from "stream";
//*--Q1: Write a function that logs the current file path and directory.
const logFileInfo = ()=>({File:import.meta.filename,Dir:import.meta.dirname});
console.log(logFileInfo());  //ANS-->{ File: '.../part1.js', Dir: '...' }

console.log("-".repeat(50));

//*--Q2: Write a function that takes a file path and returns its file name.
const getFileName = (filePath)=> path.basename(filePath);
console.log(getFileName("/user/files/report.pdf"));  //ANS-->report.pdf

console.log("-".repeat(50));

//*--Q3: Write a function that builds a path from an object.
const buildPath = (obj)=> path.format(obj);
console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));  //ANS-->/folder/app.js

console.log("-".repeat(50));

//*--Q4: Write a function that returns the file extension from a given file path.
const getExtension = (filePath)=> path.extname(filePath);
console.log(getExtension("/docs/readme.md"));  //ANS-->.md

console.log("-".repeat(50));

//*--Q5: Write a function that parses a given path and returns its name and ext.
const parsePath = (filePath)=> {
  const result = path.parse(filePath);
  return {Name:result.name,Ext:result.ext};
};
console.log(parsePath("/home/app/main.js"));  //ANS-->{ Name: 'main', Ext: '.js' }

console.log("-".repeat(50));

//*--Q6: Write a function that checks whether a given path is absolute.
const isAbsolutePath = (filePath)=> path.isAbsolute(filePath);
console.log(isAbsolutePath("/home/user/file.txt"));  //ANS-->true

console.log("-".repeat(50));

//*--Q7: Write a function that joins multiple segments.
const joinSegments = (...segments)=>path.join(...segments);
console.log(joinSegments("src","components","App.js"));  //ANS-->src/components/App.js

console.log("-".repeat(50));

//*--Q8: Write a function that resolves a relative path to an absolute one.
const resolvePath = (filePath)=> path.resolve(filePath);
console.log(resolvePath("./index.js"));  //ANS-->/home/user/project/index.js

console.log("-".repeat(50));

//*--Q9: Write a function that joins two paths.
const joinTwoPaths = (path1, path2)=> path.join(path1, path2);
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));  //ANS-->/folder1/folder2/file.txt

console.log("-".repeat(50));

//*--Q10: Write a function that deletes a file asynchronously.
const deleteFile =(filePath)=> {
  fs.unlink(filePath, ()=> console.log(`The ${path.basename(filePath)} is deleted.`));
};
fs.writeFileSync("./file.txt","delete me");  // create a file to delete
deleteFile("./file.txt");  //ANS-->The file.txt is deleted.

console.log("-".repeat(50));

//*--Q11: Write a function that creates a folder synchronously.
const createFolder = (folderPath)=> {
  if (!fs.existsSync(folderPath)) fs.mkdirSync(folderPath);
  return "Success";
};
console.log(createFolder("./my-folder"));  //ANS-->Success

console.log("-".repeat(50));

//*--Q12: Create an event emitter that listens for a "start" event and logs a welcome message.
const myEmitter = new events();
myEmitter.on("start", ()=> console.log("Welcome event triggered!"));
myEmitter.emit("start");  //ANS-->Welcome event triggered!

console.log("-".repeat(50));

//*--Q13: Emit a custom "login" event with a username parameter.
myEmitter.on("login", (username)=> console.log(`User logged in: ${username}`));
myEmitter.emit("login","Gasser");  //ANS-->User logged in: Gasser

console.log("-".repeat(50));

//*--Q14: Read a file synchronously and log its contents.
fs.writeFileSync("./notes.txt","This is a note.");
console.log(fs.readFileSync("./notes.txt","utf-8"));  //ANS-->This is a note.

console.log("-".repeat(50));

//*--Q15: Write asynchronously to a file.
const writeFile = (filePath, content)=> {
  fs.writeFile(filePath, content, ()=> console.log("File saved"));
};
writeFile("./async.txt","Async save");  //ANS-->File saved

console.log("-".repeat(50));

//*--Q16: Check if a directory exists.
console.log(fs.existsSync("./notes.txt"));  //ANS-->true

console.log("-".repeat(50));

//*--Q17: Write a function that returns the OS platform and CPU architecture.
const getSystemInfo = ()=>({Platform:os.platform(),Arch:os.arch()});
console.log(getSystemInfo());  //ANS-->{Platform:'win32',Arch:'x64'}

console.log("-".repeat(50));

//*--Q18: Use a readable stream to read a file in chunks and log each chunk.
fs.writeFileSync("./big.txt","log each chunk");
const readStream = fs.createReadStream("./big.txt",{encoding:"utf-8",highWaterMark:16});
readStream.on("data",(chunk)=>console.log("Chunk:",chunk));  //ANS-->log each chunk

console.log("-".repeat(50));

//*--Q19: Use readable and writable streams to copy content from one file to another.
const readStream2 = fs.createReadStream("./big.txt");
const writeStream = fs.createWriteStream("./dest.txt");
readStream2.pipe(writeStream);
writeStream.on("finish", ()=> console.log("File copied using streams"));  //ANS-->File copied using streams

console.log("-".repeat(50));

//*--Q20: Create a pipeline that reads a file, compresses it, and writes it to another file.
stream.pipeline(
  fs.createReadStream("./big.txt"),
  zlib.createGzip(),
  fs.createWriteStream("./big.txt.gz"),
  ()=> console.log("File compressed")
);      //ANS-->File compressed

console.log("-".repeat(50));
console.log("=".repeat(50));
//!Part2: Simple CRUD Operations Using HTTP

import http from "http";

