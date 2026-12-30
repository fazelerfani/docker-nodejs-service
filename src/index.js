const http = require('http');
const port = process.env.PORT || 3000;
const env = process.env.NODE_ENV || 'production';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`Node App Running! Env: ${env}, Port: ${port}\n`);
});

server.listen(port, () => {
  console.log(`Server listening on port ${port} in ${env} mode`);
});
