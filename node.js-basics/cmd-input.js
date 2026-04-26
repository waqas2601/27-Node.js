const http = require("http");

const arg = process.argv;
const port = arg[2];
http
  .createServer((req, res) => {
    res.write("testing input from CMD");
    res.end();
  })
  .listen(port);
