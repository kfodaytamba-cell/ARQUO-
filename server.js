const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const { Server } = require('socket.io');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = parseInt(process.env.PORT || '3000', 10);
const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer((req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  });

  const io = new Server(httpServer, {
    path: '/api/socket',
    addTrailingSlash: false,
    cors: { origin: '*' }
  });

  const rooms = new Map();

  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    socket.on('join_project', ({ projectId, user }) => {
      socket.join(projectId);
      if (!rooms.has(projectId)) {
        rooms.set(projectId, new Map());
      }
      rooms.get(projectId).set(socket.id, user);
      
      // Broadcast user joined
      io.to(projectId).emit('user_joined', {
        id: socket.id,
        user,
        activeUsers: Array.from(rooms.get(projectId).values())
      });
    });

    socket.on('cursor_move', ({ projectId, cursor }) => {
      socket.to(projectId).emit('cursor_moved', { id: socket.id, cursor });
    });

    socket.on('send_chat', ({ projectId, message }) => {
      io.to(projectId).emit('chat_message', message);
    });

    socket.on('project_update', ({ projectId, update }) => {
      socket.to(projectId).emit('project_updated', update);
    });

    socket.on('disconnect', () => {
      for (const [projectId, users] of rooms.entries()) {
        if (users.has(socket.id)) {
          const user = users.get(socket.id);
          users.delete(socket.id);
          io.to(projectId).emit('user_left', {
            id: socket.id,
            user,
            activeUsers: Array.from(users.values())
          });
        }
      }
    });
  });

  httpServer.once('error', (err) => {
    console.error(err);
    process.exit(1);
  });

  httpServer.listen(port, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});
