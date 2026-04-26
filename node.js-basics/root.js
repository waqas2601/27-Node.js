const http = require("http");

http
  .createServer((req, res) => {
    res.end("making custome module");
  })
  .listen(3200);
