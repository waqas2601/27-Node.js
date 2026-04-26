const http = require("http");

const userData = [
  {
    name: "waqas",
    age: 20,
    email: "waqas@test.com",
  },
  {
    name: "ahmad",
    age: 21,
    email: "ahmad@test.com",
  },
  {
    name: "khan",
    age: 22,
    email: "khan@test.com",
  },
];
http
  .createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.write(JSON.stringify(userData));
    res.end();
  })
  .listen(5000);
