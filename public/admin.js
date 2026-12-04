const loginForm = document.getElementById("login");
const tokenInput = document.getElementById("token");
const statusEl = document.getElementById("status");
const announceForm = document.getElementById("announce");
const textInput = document.getElementById("text");
const annonces = document.getElementById("annonces");

// socket normal (namespace /) pour recevoir les annonces
const socket = io();

socket.on("announce", (text) => {
  const li = document.createElement("li");
  li.textContent = text;
  annonces.append(li);
});

let adminSocket = null;

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  adminSocket?.disconnect();

  // le token passe dans auth, pas dans l'url
  adminSocket = io("/admin", {
    auth: { token: tokenInput.value },
  });

  adminSocket.on("connect", () => {
    statusEl.textContent = "connecté en admin";
    announceForm.hidden = false;
  });

  adminSocket.on("connect_error", (err) => {
    console.error(err.message);
    statusEl.textContent = `refusé : ${err.message}`;
    announceForm.hidden = true;
  });
});

announceForm.addEventListener("submit", (e) => {
  e.preventDefault();
  adminSocket.emit("announce", textInput.value);
  textInput.value = "";
});
