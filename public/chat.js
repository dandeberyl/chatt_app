const socket = io("http://localhost:3010");

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");

socket.emit("joinRoom", { username: "Guest", room: "General" });

socket.on("message", (msg) => {
  const item = document.createElement("li");
  item.textContent = `${msg.user}: ${msg.text}`;
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight; // auto scroll
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (input.value) {
    socket.emit("chatMessage", { room: "General", user: "Guest", text: input.value });
    input.value = "";
  }
});
