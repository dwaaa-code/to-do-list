const input = document.getElementById("task-input");
const addbtn = document.querySelector(".add-btn");
const listCard = document.querySelector(".list-card");
const listItem = document.querySelector(".list-item");

let tasks = [];

addbtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;
  const task = {
    id: Date.now(),
    title: text,
    completed: false
  };
  tasks.push(task);
  // input.value = ""; (auto delete)
  listUpdate();
});

function listUpdate() {
  listItem.innerHTML = "";
  tasks.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="task-text" style="${task.completed ? "text-decoration: line-through; opacity: 0.6;" : ""}">
        ${task.title}
      </span>
      
      <div style="display: flex; gap: 8px; align-items: center;">
        <span class="complete-btn" onclick="toggleTask(${task.id})">
          <i class="fas fa-check"></i>
        </span>
        <span class="delete-btn" onclick="deleteTask(${task.id})">
          <i class="fas fa-trash"></i>
        </span>
      </div>
    `;

    listItem.appendChild(li);
  });
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    listUpdate();
  }
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  listUpdate();
}
