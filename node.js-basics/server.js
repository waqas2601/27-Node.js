const http = require("http");
http
  .createServer((req, res) => {
    res.write("This is server response ");
    res.end("Hello");
  })
  .listen(4800);
