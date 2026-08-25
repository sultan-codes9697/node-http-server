const http = require("http");
const fs = require("fs");
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from Node.js HTTP Server!");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

fs.readFile("data.txt", "utf8", (err, data) => {
  if (err) {
    console.log("Error reading file:", err);
    return;
  }

  console.log("File content:", data);
});

fs.writeFile("data.txt", "Node.js file system module is working.", (err) => {
  if (err) {
    console.log("Error writing file:", err);
    return;
  }

  console.log("File written successfully.");
});