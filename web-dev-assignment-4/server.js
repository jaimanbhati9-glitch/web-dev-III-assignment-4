require('dotenv').config();

const express = require('express');
const http = require('http');
const connectDB = require('./config/db');

const app = express();
const server = http.createServer(app);

app.use(express.json({ limit: '10kb' }));

app.get('/', (_req, res) => {
  res.json({ message: 'Secure Connect and Communication Platform API is running' });
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api', require('./routes/protected'));
app.use('/api/notes', require('./routes/notes'));

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

// Initialize Socket.IO on the same HTTP server.
require('./socket/chat')(server);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be configured with at least 32 characters');
  }
  await connectDB();
  server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

if (require.main === module) {
  startServer().catch((err) => {
    console.error(`Startup failed: ${err.message}`);
    process.exit(1);
  });
}

module.exports = { app, server, startServer };
