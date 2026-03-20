const names = require("./4-names");
const { default: sayHi } = require("./5-utils");
const data = require("./6-alt-flavor");
require("./7-mind-granade"); //this is going to invoke that function
// const sayHi=require('./5-utils')

console.log(names,'namesss')
const sayBye=data.sayBye

sayHi('vinith')
sayHi(names.vinay)
sayHi(names.apoo)