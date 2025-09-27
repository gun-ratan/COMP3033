// server.js
const http = require('http');
const connect = require('connect');
const url = require('url'); // built-in Node module

const app = connect();

app.use((req, res) => {
  const { pathname, query } = url.parse(req.url, true);

  if (req.method !== 'GET' || pathname !== '/lab2') {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Not found. Use GET /lab2?method=&x=&y=' }));
    return;
  }

  const { method, x, y } = query;
  const allowed = ['add', 'subtract', 'multiply', 'divide'];

  if (!allowed.includes(method)) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Invalid method. Use add, subtract, multiply, or divide.' }));
    return;
  }

  const xn = Number(x);
  const yn = Number(y);

  if (Number.isNaN(xn) || Number.isNaN(yn)) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'x and y must be valid numbers.' }));
    return;
  }

  if (method === 'divide' && yn === 0) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Cannot divide by zero.' }));
    return;
  }

  let result;
  switch (method) {
    case 'add': result = xn + yn; break;
    case 'subtract': result = xn - yn; break;
    case 'multiply': result = xn * yn; break;
    case 'divide': result = xn / yn; break;
  }

  const payload = {
    x: String(x),
    y: String(y),
    operation: method,
    result: String(result)
  };

  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload, null, 2));
});

const PORT = process.env.PORT || 3000;
http.createServer(app).listen(PORT, () => {
  console.log(`lab2 server listening on http://localhost:${PORT}`);
});
