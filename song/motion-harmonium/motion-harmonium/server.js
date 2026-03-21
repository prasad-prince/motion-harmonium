const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on('play_note', (data) => {
        console.log(`Note: ${data} — sending to all clients`);
        // io.emit sends to ALL clients including sender
        // socket.broadcast sends to everyone EXCEPT sender
        // We use broadcast so controller doesn't play on itself
        socket.broadcast.emit('play_note', data);
    });

    socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.id}`);
    });
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`\n✅ Server running!`);
    console.log(`👉 Player  (desktop): http://localhost:${PORT}/player.html`);
    console.log(`👉 Controller (phone): http://<YOUR_LAN_IP>:${PORT}/controller.html\n`);
});
