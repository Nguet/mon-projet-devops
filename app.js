const http = require('http');

const hostname = '0.0.0.0';
const port = 3001; // <--- On a changé 3000 par 3001 ici

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Bravo ! Mon pipeline CI/CD fonctionne automatiquement !');
});

server.listen(port, hostname, () => {
  console.log(`Serveur en cours d'exécution sur le port ${port}`);
});