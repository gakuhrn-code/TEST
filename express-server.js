const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/greet/:name', (req, res) => {
  const name = req.params.name || 'friend';
  res.json({ message: `Hello, ${name}!` });
});

app.post('/api/echo', (req, res) => {
  res.json({ body: req.body });
});

// Export the app so tests can import it without starting the server.
module.exports = app;

// If this file is run directly, start the server as before.
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Express server listening on port ${port}`);
  });
}
