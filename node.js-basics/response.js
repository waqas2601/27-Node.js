const http = require("http");

http
  .createServer((req, res) => {
    res.setHeader("Content-Type", "text/html");
    res.write("<h2>Hello Server Response</h2>");
    res.end();
    process.exit();
  })
  .listen(4800);
