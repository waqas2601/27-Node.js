const http = require("http");

http
  .createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/html" });

    if (req.url == "/") {
      res.write(`
        <form action="/submit" method="post">
        <input type="text" placeholder="Enter name" name="name" />
        <input type="text" placeholder="Enter email" name="email" />
        <button> Submit </button>
        </form>
        `);
    } else if (req.url == "/submit") {
      res.write("<h1> Data submitted </h1>");
    }

    res.end();
  })
  .listen(3200);
