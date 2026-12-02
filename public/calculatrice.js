const form = document.getElementById("form");
const inputA = document.getElementById("a");
const inputB = document.getElementById("b");
const result = document.getElementById("result");

const socket = io();

form.addEventListener("submit", (e) => {
  // pour pas recharger la page
  e.preventDefault();

  // Number sinon 2 + 3 = "23"
  const numbers = { a: Number(inputA.value), b: Number(inputB.value) };

  socket.emit("sum", numbers, (reply) => {
    result.textContent = `${reply.a} + ${reply.b} = ${reply.total}`;
  });
});
