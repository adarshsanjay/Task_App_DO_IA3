async function addTask() {
    let task = document.getElementById("task").value;
    let deadline = document.getElementById("deadline").value;

    if (!task || !deadline) {
        alert("Enter both task and deadline");
        return;
    }

    await fetch("http://localhost:3000/tasks", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ task, deadline })
    });

    document.getElementById("task").value = "";
    document.getElementById("deadline").value = "";

    loadTasks();
}

async function loadTasks() {
    let res = await fetch("http://localhost:3000/tasks");
    let data = await res.json();

    let list = document.getElementById("list");
    list.innerHTML = "";



    data.forEach((t, i) => {
        let isOverdue = new Date(t.deadline) < new Date();

        list.innerHTML += `
        <li class="task-item d-flex justify-content-between ${isOverdue ? 'bg-danger text-white' : ''}">
            <div>
                <b>${t.task}</b><br>
                <small>${new Date(t.deadline).toLocaleString()}</small>
            </div>
        </li>`;
    });
}

async function deleteTask(id) {
    await fetch(`http://localhost:3000/tasks/${id}`, {
        method: "DELETE"
    });
    loadTasks();
}

loadTasks();