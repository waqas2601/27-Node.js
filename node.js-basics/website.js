const http = require("http");
const fs = require("fs");

http
  .createServer((req, res) => {
    fs.readFile("html/home.html", "utf-8", (error, data) => {
      if (error) {
        res.writeHead(500, { "content-type": "text/plain" });
        res.end("internal server error");
        return false;
      }
    });
    res.write("page check");
    res.end();
  })
  .listen(3200);
