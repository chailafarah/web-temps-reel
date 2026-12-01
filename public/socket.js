const statusEl = document.getElementById("status");

const socket = io();

socket.on("connect", () => {
  console.log("Connecté :", socket.id);
  statusEl.textContent = `connecté (${socket.id})`;
});

socket.on("disconnect", () => {
  console.log("Déconnecté");
  statusEl.textContent = "déconnecté";
});
