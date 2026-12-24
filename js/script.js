
/* =====================================
   STUDENT TASK MANAGEMENT SYSTEM
===================================== */

// HTML elements

const welcomePage = document.getElementById("welcomePage");
const registerPage = document.getElementById("registerPage");
const loginPage = document.getElementById("loginPage");
const dashboardPage = document.getElementById("dashboardPage");

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");


// Application data

let users = JSON.parse(localStorage.getItem("users")) || [];

let currentUser = null;
let tasks = [];
let editingIndex = null;
let deleteIndex = null;


// =====================================
// PAGE NAVIGATION
// =====================================

function showPage(page) {

    welcomePage.hidden = true;
    registerPage.hidden = true;
    loginPage.hidden = true;
    dashboardPage.hidden = true;

    page.hidden = false;

}


// Welcome page navigation

document.getElementById("goToLogin").addEventListener("click", function() {
    showPage(loginPage);
});

document.getElementById("goToRegister").addEventListener("click", function() {
    showPage(registerPage);
});

document.getElementById("backToWelcome").addEventListener("click", function() {
    showPage(welcomePage);
});

document.getElementById("backToWelcomeFromLogin").addEventListener("click", function() {
    showPage(welcomePage);
});

document.getElementById("showLoginFromRegister").addEventListener("click", function() {
    showPage(loginPage);
});

document.getElementById("showRegisterFromLogin").addEventListener("click", function() {
    showPage(registerPage);
});


// =====================================
// PROFESSIONAL NOTIFICATION
// =====================================

let toastTimer;

function showToast(message, type = "success") {

    const toast = document.getElementById("toast");
    const toastIcon = document.getElementById("toastIcon");
    const toastMessage = document.getElementById("toastMessage");

    clearTimeout(toastTimer);

    toastMessage.textContent = message;

    if (type === "success") {

        toastIcon.textContent = "✓";
        toast.style.borderLeftColor = "#28a56a";

    } else {

        toastIcon.textContent = "✕";
        toast.style.borderLeftColor = "#e74c3c";

    }

    toast.classList.add("show");

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);

}


// =====================================
// USER REGISTRATION
// =====================================

document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();

    const email = document.getElementById("registerEmail").value.trim().toLowerCase();

    const password = document.getElementById("registerPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;


    if (!name || !email || !password || !confirmPassword) {

        showToast("Please fill in all fields!", "error");
        return;

    }


    if (password.length < 6) {

        showToast("Password must contain at least 6 characters!", "error");
        return;

    }


    if (password !== confirmPassword) {

        showToast("Passwords do not match!", "error");
        return;

    }


    const existingUser = users.find(user => user.email === email);

    if (existingUser) {

        showToast("This email is already registered!", "error");
        return;

    }


    const newUser = {

        name: name,
        email: email,
        password: password

    };


    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));


    document.getElementById("registerForm").reset();

    document.getElementById("loginEmail").value = email;

    showPage(loginPage);

    showToast("Registration successful! Please login.");

});


// =====================================
// USER LOGIN
// =====================================

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();

    const password = document.getElementById("loginPassword").value;


    const user = users.find(user =>
        user.email === email && user.password === password
    );


    if (!user) {

        showToast("Invalid email or password!", "error");
        return;

    }


    currentUser = user;

    // Load only this student's tasks

    const taskKey = "tasks_" + currentUser.email;

    tasks = JSON.parse(localStorage.getItem(taskKey)) || [];


    // Display student's name

    document.getElementById("studentName").textContent = currentUser.name;
    // Display logged-in student's profile details
document.getElementById("profileName").textContent = currentUser.name;

document.getElementById("profileEmail").textContent = currentUser.email;

document.getElementById("profileAvatar").textContent =
    currentUser.name.charAt(0).toUpperCase();


    document.getElementById("loginForm").reset();

    taskForm.reset();

    editingIndex = null;

    taskForm.querySelector("button[type='submit']").textContent = "Add Task";

    document.getElementById("addTaskSection").hidden = true;


    displayTasks();

showPage(dashboardPage);

showToast("Welcome back, " + currentUser.name + "!");

// Check pending task deadlines after login

setTimeout(() => {
    checkDeadlineNotifications();
}, 3200);

});


// =====================================
// LOGOUT
// =====================================

document.getElementById("logoutBtn").addEventListener("click", function() {

    currentUser = null;

    tasks = [];

    editingIndex = null;

    taskForm.reset();

    document.getElementById("addTaskSection").hidden = true;

    showPage(welcomePage);

    showToast("You have logged out successfully!");

});


// =====================================
// ADD TASK SECTION NAVIGATION
// =====================================

document.getElementById("showAddTask").addEventListener("click", function() {

    editingIndex = null;

    taskForm.reset();

    taskForm.querySelector("button[type='submit']").textContent = "Add Task";

    document.getElementById("addTaskSection").hidden = false;

    document.getElementById("addTaskSection").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


document.getElementById("cancelAddTask").addEventListener("click", function() {

    taskForm.reset();

    editingIndex = null;

    taskForm.querySelector("button[type='submit']").textContent = "Add Task";

    document.getElementById("addTaskSection").hidden = true;

});


// =====================================
// SAVE TASKS FOR CURRENT USER
// =====================================

function saveTasks() {

    if (!currentUser) return;

    const taskKey = "tasks_" + currentUser.email;

    localStorage.setItem(taskKey, JSON.stringify(tasks));

}


// =====================================
// SAFELY DISPLAY USER-ENTERED TEXT
// =====================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"

    })[character]);

}


// =====================================
// DISPLAY ALL TASKS
// =====================================

function displayTasks() {

    taskList.innerHTML = "";

    if (tasks.length === 0) {

        taskList.innerHTML = `
            <tr>
                <td colspan="6" class="empty-message">
                    No tasks added yet.
                </td>
            </tr>
        `;

    }


    tasks.forEach((task, index) => {

        const row = document.createElement("tr");

        const statusClass =
            task.status === "Completed"
            ? "status-completed"
            : "status-pending";


        row.innerHTML = `

            <td>${escapeHTML(task.name)}</td>

            <td>${escapeHTML(task.subject)}</td>

            <td>${escapeHTML(task.dueDate)}</td>

            <td>${escapeHTML(task.priority)}</td>

            <td class="${statusClass}">
                ${escapeHTML(task.status)}
            </td>

            <td>

                <div class="action-buttons">

                    <button class="edit-btn"
                        onclick="editTask(${index})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteTask(${index})">
                        Delete
                    </button>

                    ${
                        task.status === "Pending"
                        ? `<button class="complete-btn"
                            onclick="completeTask(${index})">
                            Complete
                           </button>`
                        : ""
                    }

                </div>

            </td>

        `;


        taskList.appendChild(row);

    });


    updateDashboard();

}
function displayUpcomingDeadlines() {
    const deadlinesList = document.getElementById("deadlinesList");

    if (!currentUser) return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadlineTasks = tasks
        .filter(task => task.status === "Pending")
        .map(task => {
            const [year, month, day] = task.dueDate.split("-").map(Number);
            const dueDate = new Date(year, month - 1, day);

            dueDate.setHours(0, 0, 0, 0);

            const difference = Math.round(
                (dueDate - today) / (1000 * 60 * 60 * 24)
            );

            return { ...task, difference };
        })
        .filter(task => task.difference <= 2)
        .sort((a, b) => a.difference - b.difference);

    if (deadlineTasks.length === 0) {
        deadlinesList.innerHTML = `
            <div class="no-deadlines">
                No upcoming or overdue deadlines. Great job!
            </div>
        `;
        return;
    }

    deadlinesList.innerHTML = deadlineTasks.map(task => {
        let statusText;
        let statusClass;

        if (task.difference < 0) {
            statusText = "Overdue";
            statusClass = "overdue";
        } else if (task.difference === 0) {
            statusText = "Due Today";
            statusClass = "today";
        } else {
            statusText = "Due in " + task.difference + " day(s)";
            statusClass = "upcoming";
        }

        return `
            <div class="deadline-card ${statusClass}">
                <div class="deadline-info">
                    <h3>${escapeHTML(task.taskName)}</h3>
                    <p>
                        Subject: ${escapeHTML(task.subject)}
                        | Due: ${task.dueDate}
                    </p>
                </div>

                <span class="deadline-status ${statusClass}">
                    ${statusText}
                </span>
            </div>
        `;
    }).join("");
}
// =====================================
// AUTOMATIC DEADLINE NOTIFICATIONS
// =====================================

function checkDeadlineNotifications() {

    if (!currentUser) return;

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const overdueTasks = [];
    const todayTasks = [];
    const upcomingTasks = [];

    tasks.forEach(task => {

        // Only check pending tasks
        if (task.status !== "Pending") return;

        const [year, month, day] = task.dueDate.split("-").map(Number);

        const dueDate = new Date(year, month - 1, day);

        dueDate.setHours(0, 0, 0, 0);

        const difference = Math.round(
            (dueDate - today) / (1000 * 60 * 60 * 24)
        );

        if (difference < 0) {

            overdueTasks.push(task);

        } else if (difference === 0) {

            todayTasks.push(task);

        } else if (difference <= 2) {

            upcomingTasks.push(task);

        }

    });


    // Show the most urgent notification first

    if (overdueTasks.length > 0) {

        showToast(
            overdueTasks.length +
            " pending task(s) have missed their deadline!",
            "error"
        );

    } else if (todayTasks.length > 0) {

        showToast(
            todayTasks.length +
            " pending task(s) are due today!",
            "error"
        );

    } else if (upcomingTasks.length > 0) {

        showToast(
            upcomingTasks.length +
            " pending task(s) are due within 2 days!",
            "error"
        );

    }

}


// =====================================
// UPDATE DASHBOARD STATISTICS
// =====================================

function updateDashboard() {

    document.getElementById("totalTasks").textContent =
        tasks.length;

    document.getElementById("pendingTasks").textContent =
        tasks.filter(task => task.status === "Pending").length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.status === "Completed").length;
        displayUpcomingDeadlines();

}


// =====================================
// ADD OR UPDATE TASK
// =====================================

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!currentUser) return;


    const taskName =
        document.getElementById("taskName").value.trim();

    const subject =
        document.getElementById("subject").value.trim();

    const dueDate =
        document.getElementById("dueDate").value;

    const priority =
        document.getElementById("priority").value;


    if (!taskName || !subject || !dueDate) {

        showToast("Please fill in all required fields!", "error");
        return;

    }


    const taskData = {

        name: taskName,
        subject: subject,
        dueDate: dueDate,
        priority: priority,

        status: editingIndex === null
            ? "Pending"
            : tasks[editingIndex].status

    };


    if (editingIndex === null) {

        tasks.push(taskData);

        showToast("Task added successfully!");

    } else {

        tasks[editingIndex] = taskData;

        editingIndex = null;

        taskForm.querySelector("button[type='submit']").textContent =
            "Add Task";

        showToast("Task updated successfully!");

    }


    saveTasks();

    displayTasks();

    taskForm.reset();

    document.getElementById("addTaskSection").hidden = true;

});


// =====================================
// EDIT TASK
// =====================================

function editTask(index) {

    const task = tasks[index];

    document.getElementById("taskName").value = task.name;

    document.getElementById("subject").value = task.subject;

    document.getElementById("dueDate").value = task.dueDate;

    document.getElementById("priority").value = task.priority;


    editingIndex = index;

    taskForm.querySelector("button[type='submit']").textContent =
        "Update Task";


    document.getElementById("addTaskSection").hidden = false;

    document.getElementById("addTaskSection").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// =====================================
// DELETE TASK USING CUSTOM MODAL
// =====================================

function deleteTask(index) {

    deleteIndex = index;

    document.getElementById("confirmModal").style.display = "flex";

}


// Cancel deletion

document.getElementById("cancelDelete").addEventListener("click", function() {

    document.getElementById("confirmModal").style.display = "none";

    deleteIndex = null;

});


// Confirm deletion

document.getElementById("confirmDelete").addEventListener("click", function() {

    if (deleteIndex === null) return;


    const index = deleteIndex;

    tasks.splice(index, 1);


    if (editingIndex === index) {

        editingIndex = null;

        taskForm.reset();

        taskForm.querySelector("button[type='submit']").textContent =
            "Add Task";

        document.getElementById("addTaskSection").hidden = true;

    } else if (editingIndex !== null && editingIndex > index) {

        editingIndex--;

    }


    saveTasks();

    displayTasks();

    document.getElementById("confirmModal").style.display = "none";

    deleteIndex = null;

    showToast("Task deleted successfully!");

});


// =====================================
// COMPLETE TASK
// =====================================

function completeTask(index) {

    tasks[index].status = "Completed";

    saveTasks();

    displayTasks();

    showToast("Task marked as completed!");

}


// =====================================
// INITIAL PAGE
// =====================================

// Always show the welcome page when the
// application is opened or refreshed.

showPage(welcomePage);
