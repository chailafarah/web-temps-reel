const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");
const usersEl = document.getElementById("users");
const countEl = document.getElementById("count");
const meEl = document.getElementById("me");

const socket = io();

socket.on("connect", () => {
  meEl.textContent = socket.id;
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  socket.emit("chat:message", input.value);
  input.value = "";
});

socket.on("chat:message", ({ from, text }) => {
  const li = document.createElement("li");
  // textContent et pas innerHTML, sinon on peut injecter du html
  li.textContent = `${from} : ${text}`;
  messages.append(li);
});

// bonus : liste des connectes
socket.on("users", (ids) => {
  countEl.textContent = ids.length;
  usersEl.innerHTML = "";
  for (const id of ids) {
    const li = document.createElement("li");
    li.textContent = id === socket.id ? `${id} (moi)` : id;
    usersEl.append(li);
  }
});
