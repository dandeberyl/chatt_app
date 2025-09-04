let socket;
let username;

function joinChat() {
  username = document.getElementById("username").value.trim();
  if (!username) return alert("Enter a username!");

  localStorage.setItem("username", username);

  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("chatContainer").classList.remove("hidden");

  socket = io("http://localhost:3010");

  socket.on("connect", () => {
    socket.emit("set_username", username);
  });

  socket.on("chat_history", (messages) => {
    messages.forEach((msg) => {
      addMessage(msg.username, msg.message, msg.username === username);
    });
  });

  socket.on("chat_message", (data) => {
    addMessage(data.username, data.message, data.username === username);
  });
}

function sendMessage() {
  const msg = document.getElementById("message").value.trim();
  if (!msg || !socket) return;
  socket.emit("chat_message", msg);
  document.getElementById("message").value = "";
}

function addMessage(sender, message, isOwn = false) {
  const chat = document.getElementById("chat");
  const msgEl = document.createElement("div");
  msgEl.className = `flex ${isOwn ? "justify-end" : "justify-start"}`;
  msgEl.innerHTML = `
    <div class="${isOwn ? "bg-green-100" : "bg-gray-200"} p-2 rounded max-w-[75%]">
      <p class="text-sm font-semibold">${sender}</p>
      <p>${message}</p>
    </div>
  `;
  chat.appendChild(msgEl);
  chat.scrollTop = chat.scrollHeight;
}
