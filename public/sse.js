const list = document.getElementById("users");
const eventsEl = document.getElementById("events");

let events = 0;

function render(u) {
  const li = document.createElement("li");
  li.dataset.id = u.id;
  li.textContent = `#${u.id} ${u.name} (@${u.username}) - ${u.email}`;
  list.appendChild(li);
}

function remove(id) {
  list.querySelector(`li[data-id="${id}"]`)?.remove();
}

function count() {
  events++;
  eventsEl.textContent = events;
}

// on charge la liste une fois, apres c'est que les events
const res = await fetch("/users");
for (const u of await res.json()) render(u);

const source = new EventSource("/users/stream");

source.addEventListener("user-added", (e) => {
  render(JSON.parse(e.data));
  count();
});

source.addEventListener("user-deleted", (e) => {
  remove(JSON.parse(e.data).id);
  count();
});

source.onerror = () => {
  console.log("Coupure, reconnexion automatique…");
};
