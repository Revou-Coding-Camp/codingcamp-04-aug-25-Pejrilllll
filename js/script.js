let todoList = [];
let filterActive = false;

document
  .getElementById("todo-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    validateForm();
  });

function validateForm() {
  const todoInput = document.getElementById("todo-input");
  const dateInput = document.getElementById("date-input");
  if (todoInput.value.trim() === "" || dateInput.value === "") {
    alert("Please fill in both fields.");
    return;
  }
  addTodo(todoInput.value, dateInput.value);
  todoInput.value = "";
  dateInput.value = "";
}

function addTodo(task, date) {
  todoList.push({ task, date, done: false });
  displayTodos();
}

function displayTodos() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  let filtered = todoList;
  if (filterActive) {
    filtered = todoList.filter((todo) => !todo.done);
  }

  if (filtered.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 4;
    cell.style.color = "var(--gray)";
    cell.style.textAlign = "center";
    cell.textContent = "No task found";
    row.appendChild(cell);
    taskList.appendChild(row);
    return;
  }

  filtered.forEach((item, index) => {
    const row = document.createElement("tr");

    // Task
    const taskCell = document.createElement("td");
    taskCell.textContent = item.task;
    row.appendChild(taskCell);

    // Date
    const dateCell = document.createElement("td");
    dateCell.textContent = item.date;
    row.appendChild(dateCell);

    // Status
    const statusCell = document.createElement("td");
    statusCell.textContent = item.done ? "Done" : "Pending";
    statusCell.className = item.done ? "status-done" : "status-pending";
    row.appendChild(statusCell);

    // Actions
    const actionCell = document.createElement("td");
    // Toggle done button
    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = item.done ? "Undo" : "Done";
    toggleBtn.className = "btn btn-blue";
    toggleBtn.onclick = () => {
      item.done = !item.done;
      displayTodos();
    };
    actionCell.appendChild(toggleBtn);

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "btn btn-red";
    delBtn.style.marginLeft = "8px";
    delBtn.onclick = () => {
      todoList.splice(todoList.indexOf(item), 1);
      displayTodos();
    };
    actionCell.appendChild(delBtn);

    row.appendChild(actionCell);
    taskList.appendChild(row);
  });
}

// Filter button
document.getElementById("filter-button").addEventListener("click", function () {
  filterActive = !filterActive;
  this.textContent = filterActive ? "Show All" : "Filter";
  displayTodos();
});

// Delete all button
document
  .getElementById("delete-all-button")
  .addEventListener("click", function () {
    if (confirm("Delete all tasks?")) {
      todoList = [];
      displayTodos();
    }
  });

// Initial render
displayTodos();
