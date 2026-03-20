// _dirname - path to current directory

const process = require("process");
const { clearInterval } = require("timers");

// _filename - filename

// require - function to use modules
// module - info about current module

// process - infor about env where the program is being executed

// console.log(__dirname)
// console.log(__filename)
// console.log('require:',require)
// console.log('module:',module)
// console.log('process:',process)

let count = 0;
const interval = setInterval(() => {
  console.log("vinay", count);
  count++;
  if (count === 10) {
    clearInterval(interval);
  }
}, 1000);
