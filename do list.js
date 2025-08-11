
let mytasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(mytasks));
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
    mytasks.forEach((task, i) => {
        if (currentFilter === "complete" && !task.completed) return;
        if (currentFilter === "uncomplete" && task.completed) return;

        let li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        let span = document.createElement("span");
        span.textContent = task.text;

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.onchange = () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = "Delete";
        deleteBtn.className = "deleteBtn";
        deleteBtn.onclick = () => {
            mytasks.splice(i, 1);
            saveTasks();
            renderTasks();
        };

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

document.getElementById("addBtn").onclick = () => {
    let text = document.getElementById("taskInput").value.trim();
    if (text) {
        mytasks.push({ text, completed: false });
        document.getElementById("taskInput").value = "";
        saveTasks();
        renderTasks();
    }
};

document.getElementById("taskInput").addEventListener("keydown", e => {
    if (e.key === "Enter") document.getElementById("addBtn").click();
});

document.querySelectorAll(".filters button").forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.id.replace("show", "").toLowerCase();
        renderTasks();
    };
});

renderTasks();