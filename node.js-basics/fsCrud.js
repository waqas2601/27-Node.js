const fs = require("fs");

const operation = process.argv[2];
if (operation == "write") {
  const name = process.argv[3];
  const content = process.argv[4];
  const fullName = "files/" + name + ".txt";
  fs.writeFileSync(fullName, content);
}

// fs.writeFileSync("files/banana.txt", "This is a fruit");

// fs.unlinkSync("files/banana.txt");

// const data = fs.readFileSync("files/apple.txt", "utf-8");
// console.log(data);

fs.appendFileSync("files/apple.txt", " and this is good for health");
