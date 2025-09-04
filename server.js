const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("set_username", (username) => {
    socket.username = username;
    console.log(`${username} joined`);

    socket.broadcast.emit("chat_message", {
      username: '',
      message: `${username} joined the chat`,
    });
  });

  socket.on("chat_message", (message) => {
    if (!socket.username) return;
    io.emit("chat_message", {
      username: socket.username,
      message,
    });
  });

  socket.on("disconnect", () => {
    if (socket.username) {
      console.log(`${socket.username} disconnected`);
      io.emit("chat_message", {
        username: '',
        message: `${socket.username} left the chat`,
      });
    }
  });
});

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const PORT = process.env.PORT || 3010;
server.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
