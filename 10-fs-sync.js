const { readFileSync, writeFileSync } = require("fs");

//same as fs.readFileSync
console.log("start");
const first = readFileSync("./content/first.txt", "utf8");
const second = readFileSync("./content/second.txt", "utf8");

// console.log(first,second)

writeFileSync(
  "./content/result-sync.txt",
  `Here is the result: ${first},${second}`,
  { flag: "a" }, //a is for append..
);

console.log("done with task");
console.log("startin the next one");
