const { Server } = require('socket.io');

module.exports = (server) => {
  const io = new Server(server, {
    cors: { origin: process.env.CLIENT_ORIGIN || '*' }
  });

  io.on('connection', (socket) => {
    console.log(`[socket] connected: ${socket.id}`);

    socket.on('chat message', (message) => {
      if (typeof message !== 'string' || !message.trim()) return;
      const msg = message.trim().slice(0, 1000);
      console.log(`[socket] message from ${socket.id}: ${msg}`);
      io.emit('chat message', { from: socket.id, msg });
    });

    socket.on('disconnect', () => {
      console.log(`[socket] disconnected: ${socket.id}`);
    });
  });

  return io;
};
