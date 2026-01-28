const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("BACKEND IS RUNNING");
});

server.listen(5000, () => {
  console.log("✅ TEST SERVER LISTENING ON PORT 5000");
});
