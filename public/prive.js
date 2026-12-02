const form = document.getElementById("form");
const input = document.getElementById("input");
const toEl = document.getElementById("to");
const messages = document.getElementById("messages");
const meEl = document.getElementById("me");

const socket = io();

socket.on("connect", () => {
  meEl.textContent = socket.id;
});

function addMessage(text) {
  const li = document.createElement("li");
  li.textContent = text;
  messages.append(li);
}

// la liste des destinataires = tous les connectés sauf moi
socket.on("users", (ids) => {
  toEl.innerHTML = "";
  for (const id of ids) {
    if (id === socket.id) continue;
    const option = document.createElement("option");
    option.value = id;
    option.textContent = id;
    toEl.append(option);
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!toEl.value) return;

  socket.emit("chat:private", { to: toEl.value, text: input.value });
  // io.to(id) n'envoie pas a l'expediteur, donc on l'affiche nous meme
  addMessage(`${socket.id} → ${toEl.value} : ${input.value}`);
  input.value = "";
});

socket.on("chat:private", ({ from, text }) => {
  addMessage(`${from} → moi : ${text}`);
});
