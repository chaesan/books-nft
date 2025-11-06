const express = require('express');
const bodyParser = require('body-parser');

const bookRoutes = require('./routes/books');
const userRoutes = require('./routes/users');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// Routes
app.use('/books', bookRoutes);
app.use('/users', userRoutes);

// Start Server
app.listen(PORT, () => {
  console.log(`Amphoreus server running at http://localhost:${PORT}`);
});
