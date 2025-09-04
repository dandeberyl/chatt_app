const { Message } = require("./models");

module.exports = (io) => {
  io.on("connection", async (socket) => {
    console.log("User connected:", socket.id);

    const history = await Message.findAll({
      order: [["created_at", "ASC"]],
      limit: 20,
    });
    socket.emit("chat_history", history);

    socket.on("set_username", (username) => {
      socket.username = username;
      console.log(`${username} joined`);
    });

    socket.on("chat_message", async (msg) => {
      if (!socket.username) return;

      await Message.create({
        username: socket.username,
        message: msg,
      });

      io.emit("chat_message", {
        username: socket.username,
        message: msg,
      });
    });

    socket.on("disconnect", () => {
      console.log("Disconnected:", socket.id);
    });
  });
};
