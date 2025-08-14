// const todos = [
//   {
//     id: 1,
//     title: "Learn javascript fundamentals",
//     completed: false,
//   },
//   {
//     id: 2,
//     title: "Build a todo app",
//     completed: true,
//   },
//   {
//     id: 3,
//     title: "Master async programming",
//     completed: false,
//   },
//   {
//     id: 4,
//     title: "Practice Python",
//     completed: false,
//   },
// ];

// const taskList = document.getElementById("taskList");
// const taskCount = document.getElementById("taskCount");
// const todoInput = document.getElementById("todoInput");
// const todoForm = document.getElementById("todoForm");

// function showTodoList() {
//   taskList.innerHTML = "";
//   taskCount.innerText = todos.length + " tasks";
//   for (const todoItem of todos) {
//     const item = `
//             <li class="todo-item ${todoItem.completed ? "completed" : ""}">
//             <div class="task-container ${
//               todoItem.completed ? "checked" : ""
//             }">
//             </div>
//             <span class="task-title">${todoItem.title}</span>
//             <button class="delete-btn">x</button>
//             </li>
//             `;
//     taskList.innerHTML = item + taskList.innerHTML;
//   }
// }

// showTodoList();

// todoForm.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const newTodoTitle = todoInput.value.trim();

//   todos.push({
//     id: todos.length + 1,
//     title: newTodoTitle,
//     completed: false,
//   });
//   showTodoList();
//   todoInput.value = "";
// });


/* 2nd code snippet for toto list*/
const todos = [
  {
    id: 1,
    title: "Learn javascript fundamentals",
    completed: false,
    createdAt: new Date("2024-01-15"),
    completedAt: null
  },
  {
    id: 2,
    title: "Build a todo app",
    completed: true,
    createdAt: new Date("2024-01-16"),
    completedAt: new Date("2024-01-18")
  },
  {
    id: 3,
    title: "Master async programming",
    completed: false,
    createdAt: new Date("2024-01-17"),
    completedAt: null
  },
  {
    id: 4,
    title: "Practice Python",
    completed: false,
    createdAt: new Date("2024-01-18"),
    completedAt: null
  },
];

const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const todoInput = document.getElementById("todoInput");
const todoForm = document.getElementById("todoForm");

// Helper function to format date
function formatDate(date) {
  if (!date) return "";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

// Helper function to format relative time
function getRelativeTime(date) {
  if (!date) return "";
  const now = new Date();
  const diffTime = now - date;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  return formatDate(date);
}

function showTodoList() {
  taskList.innerHTML = "";
  taskCount.innerText = todos.length + " tasks";
  
  for (const todoItem of todos) {
    const createdDate = getRelativeTime(todoItem.createdAt);
    const completedDate = todoItem.completedAt ? getRelativeTime(todoItem.completedAt) : "";
    
    const item = `
      <li class="todo-item ${todoItem.completed ? "completed" : ""}">
        <div class="task-container ${todoItem.completed ? "checked" : ""}" data-id="${todoItem.id}"></div>
        <div class="task-content">
          <span class="task-title">${todoItem.title}</span>
          <div class="task-dates">
            <small class="created-date">Created: ${createdDate}</small>
            ${completedDate ? `<small class="completed-date">Completed: ${completedDate}</small>` : ''}
          </div>
        </div>
        <button class="delete-btn" data-id="${todoItem.id}">x</button>
      </li>
    `;
    taskList.innerHTML = item + taskList.innerHTML;
  }
}

// Add click event listeners for toggle and delete
function addEventListeners() {
  // Toggle completion
  document.querySelectorAll('.task-container').forEach(container => {
    container.addEventListener('click', function() {
      const todoId = parseInt(this.getAttribute('data-id'));
      const todo = todos.find(t => t.id === todoId);
      
      if (todo) {
        todo.completed = !todo.completed;
        todo.completedAt = todo.completed ? new Date() : null;
        showTodoList();
        addEventListeners(); // Re-add event listeners
      }
    });
  });

  // Delete todo
  document.querySelectorAll('.delete-btn').forEach(button => {
    button.addEventListener('click', function() {
      const todoId = parseInt(this.getAttribute('data-id'));
      const todoIndex = todos.findIndex(t => t.id === todoId);
      
      if (todoIndex > -1) {
        todos.splice(todoIndex, 1);
        showTodoList();
        addEventListeners(); // Re-add event listeners
      }
    });
  });
}

showTodoList();
addEventListeners();

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newTodoTitle = todoInput.value.trim();
  
  if (newTodoTitle) {
    // Generate a proper unique ID
    const newId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;
    
    todos.push({
      id: newId,
      title: newTodoTitle,
      completed: false,
      createdAt: new Date(),
      completedAt: null
    });
    
    showTodoList();
    addEventListeners(); // Re-add event listeners
    todoInput.value = "";
  }
});