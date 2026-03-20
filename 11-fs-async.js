const { readFile, writeFile } = require("fs");
console.log("start");
readFile("./content/first.txt", "utf8", (err, result) => {
  if (err) {
    console.log("err", err);
    return;
  }
  const first = result;
  readFile("./content/second.txt", "utf8", (err, result) => {
    if (err) {
      console.log("err", err);
      return;
    }
    const second = result;
    writeFile(
      "./content/result-async.txt",
      `Here is the result: ${first},${second}`,
      (err, result) => {
        if (err) {
          console.log("err in write", err);
          return;
        }
        // console.log(result);
        console.log("done with this task");
      },
    );
  });
});

console.log("startin the next task");

//start
// startin the next task
// done with this task
//node offloads heavy task, and continue when its done..and other heavy ones happen asynchornously
 