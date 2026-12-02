const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");
const meEl = document.getElementById("me");
const currentEl = document.getElementById("current");
const leaveBtn = document.getElementById("leave");

const socket = io();
let current = null;

socket.on("connect", () => {
  meEl.textContent = socket.id;
});

function addMessage(text) {
  const li = document.createElement("li");
  li.textContent = text;
  messages.append(li);
}

function leave() {
  if (!current) return;
  socket.emit("room:leave", current);
  addMessage(`vous avez quitté ${current}`);
  current = null;
  currentEl.textContent = "aucun";
}

// un seul salon a la fois : on quitte l'ancien avant de rejoindre
for (const btn of document.querySelectorAll(".room")) {
  btn.addEventListener("click", () => {
    const room = btn.dataset.room;
    if (room === current) return;
    leave();
    socket.emit("room:join", room);
    current = room;
    currentEl.textContent = room;
    addMessage(`vous avez rejoint ${room}`);
  });
}

leaveBtn.addEventListener("click", leave);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!current) return alert("Choisis un salon d'abord");
  socket.emit("room:message", { room: current, text: input.value });
  input.value = "";
});

socket.on("room:message", ({ room, from, text }) => {
  addMessage(`[${room}] ${from} : ${text}`);
});

socket.on("room:info", (info) => {
  addMessage(`* ${info}`);
});
