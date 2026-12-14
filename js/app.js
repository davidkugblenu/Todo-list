let tasks = [
    {
        id: 1,
        text: "Learn HTML",
        done: false
    },
    {
        id: 2,
        text: "Learn Tailwind CSS",
        done: false
    },
    {
        id: 3,
        text: "Learn JavaScript",
        done: false
    }
];

function addTask(text) {
    const newTask = {
        id: Date.now(),
        text: text,
        done: false
    };

    tasks = [...tasks, newTask];
}

 const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task");
const taskList = document.querySelector("#task-list");
const completedTaskList = document.querySelector("#completed-task-list");
const tasksLeft = document.querySelector("#tasks-left");

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") return;

   addTask(text);
renderTasks();
});

function renderTasks() {
    taskList.innerHTML = "";
    completedTaskList.innerHTML = "";
    const remaining = tasks.filter((task) => !task.done).length;

tasksLeft.textContent = `Tasks left: ${remaining}`;

    for (const task of tasks) {
        const li = document.createElement("li");

        li.className = "flex items-center gap-2 bg-gray-50 rounded-lg p-3 transition duration-300 hover:-translate-x-4 hover:shadow-lg";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        const label = document.createElement("label");
        label.textContent = task.text;

        if (task.done) {
            label.className = "text-gray-500 line-through";
        }

        checkbox.addEventListener("change", () => {
            task.done = checkbox.checked;
            renderTasks();
        });

        const deleteBtn = document.createElement("button");

deleteBtn.textContent = "Delete";
deleteBtn.className = "ml-auto text-red-600 hover:text-red-800 font-semibold";
deleteBtn.addEventListener("click", () => {
    tasks = tasks.filter((item) => item.id !== task.id);
    renderTasks();
});

li.append(checkbox, label, deleteBtn);

        if (task.done) {
            completedTaskList.append(li);
        } else {
            taskList.append(li);
        }
    }
}
renderTasks();