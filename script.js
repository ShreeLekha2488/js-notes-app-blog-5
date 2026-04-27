const input = document.getElementById("input");
const list = document.getElementById("list");
const count = document.getElementById("count");

let tasks = [];
let filter = "all";

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && input.value.trim()) {
    tasks.push({ text: input.value, done: false });
    input.value = "";
    render();
  }
});

function render() {
  list.innerHTML = "";

  let filtered = tasks.filter(t => {
    if (filter === "active") return !t.done;
    if (filter === "completed") return t.done;
    return true;
  });

  filtered.forEach((task, i) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("completed");

    li.innerHTML = `
      <div class="left">
        <div class="check" onclick="toggle(${i})"></div>
        <span>${task.text}</span>
      </div>
      <span class="delete" onclick="removeTask(${i})">✖</span>
    `;

    list.appendChild(li);
  });

  count.textContent = `${tasks.filter(t => !t.done).length} items left`;
}

function toggle(i) {
  tasks[i].done = !tasks[i].done;
  render();
}

function removeTask(i) {
  tasks.splice(i, 1);
  render();
}

function setFilter(type, el) {
  filter = type;

  document.querySelectorAll(".filters span")
    .forEach(s => s.classList.remove("active"));

  el.classList.add("active");
  render();
}

function clearCompleted() {
  tasks = tasks.filter(t => !t.done);
  render();
}