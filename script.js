// Get elements from the HTML
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const emptyState = document.getElementById("empty-state");


// Store tasks
let tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];


// Display tasks
function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function (task) {

        const taskItem = document.createElement("li");
        taskItem.className = "task-item";

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        // Task text
        const taskTextElement = document.createElement("span");
        taskTextElement.className = "task-text";
        taskTextElement.textContent = task.text;

        // Actions container
        const taskActions = document.createElement("div");
        taskActions.className = "task-actions";

        // Complete button
        const completeBtn = document.createElement("button");
        completeBtn.className = "complete-btn";
        completeBtn.textContent = "✓";

        completeBtn.title = task.completed
            ? "Mark as incomplete"
            : "Mark as complete";

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "🗑️";
        deleteBtn.title = "Delete task";

        // Complete task
        completeBtn.addEventListener("click", function () {

            task.completed = !task.completed;

            saveTasks();
            renderTasks();
        });

        // Delete task
        deleteBtn.addEventListener("click", function () {

            tasks = tasks.filter(function (item) {
                return item.id !== task.id;
            });

            saveTasks();
            renderTasks();
        });

        // Build task
        taskActions.appendChild(completeBtn);
        taskActions.appendChild(deleteBtn);

        taskItem.appendChild(taskTextElement);
        taskItem.appendChild(taskActions);

        taskList.appendChild(taskItem);
    });

    updateTaskCount();
    updateEmptyState();
}


// Add a new task
function addTask() {

    const taskText = taskInput.value.trim();

    // Prevent empty tasks
    if (taskText === "") {
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskInput.focus();
}


// Save tasks to localStorage
function saveTasks() {

    localStorage.setItem("todoTasks", JSON.stringify(tasks));
}


// Update task count
function updateTaskCount() {

    const totalTasks = tasks.length;

    if (totalTasks === 0) {
        taskCount.textContent = "0 tasks";
    } else if (totalTasks === 1) {
        taskCount.textContent = "1 task";
    } else {
        taskCount.textContent = `${totalTasks} tasks`;
    }
}


// Show or hide empty state
function updateEmptyState() {

    if (tasks.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }
}


// Add task when button is clicked
addTaskBtn.addEventListener("click", addTask);


// Add task when Enter is pressed
taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        addTask();
    }
});


// Load saved tasks when page opens
renderTasks();