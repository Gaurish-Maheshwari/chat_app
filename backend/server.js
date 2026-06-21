const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
app.use(cors());

const server = http.createServer(app);

// Setup Socket.io and handle CORS for local development
const io = new Server(server, {
  cors: {
    origin: "*", 
    methods: ["GET", "POST"],
  },
});

// Listen for connections
io.on("connection", (socket) => {
  console.log(`User Connected: ${socket.id}`);

  // Handle joining a specific chat room
  socket.on("join_room", (room) => {
    socket.join(room);
    console.log(`User ID: ${socket.id} joined room: ${room}`);
  });

  // Handle incoming messages and broadcast to the specific room
  socket.on("send_message", (data) => {
    // Broadcasts to everyone in the room EXCEPT the sender
    socket.to(data.room).emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log(`User Disconnected: ${socket.id}`);
  });
});

server.listen(3001, () => {
  console.log("SERVER RUNNING ON PORT 3001");
});