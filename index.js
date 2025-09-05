const express = require("express");
const app = express();
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const port = 3001;

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log(`User Connected: ${socket.id}`);

  socket.on("join_room", (room) => {
    socket.join(room);
  });

  socket.on("send_position", (data) => {
    const { position, room } = data;
    socket.to(room).emit("receive_position", position);
  });

  socket.on("restart_trigger", (data) => {
    const { room } = data;
    socket.to(room).emit("restart_game", true);
  });
});

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
