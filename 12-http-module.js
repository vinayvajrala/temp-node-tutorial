const http = require("http");

const server = http.createServer((req, res) => {
  //   console.log(req);
  if (req.url === "/") {
    return res.end("Welcome to our home pae"); //added return to not have the server throw error
  }
  if (req.url === "/about") {
    return res.end("welcome to about page");
  }
  return res.end(`
    <h1>Oops!!</h1>
    <p>we can't seem to find the page you are looking for</p>
    <a href="/">back to home</a>
    `);
});

server.listen(3000);
