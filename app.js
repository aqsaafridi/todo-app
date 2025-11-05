// ✅ Import Firebase functions
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import {
  getDatabase,
  ref,
  push,
  set,
  onValue,
  remove
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

// ✅ Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAV4uBacvlaTcUfixAai5ZTzXmY8SXpMY0",
  authDomain: "todo-app-7449a.firebaseapp.com",
  databaseURL: "https://todo-app-7449a-default-rtdb.firebaseio.com",
  projectId: "todo-app-7449a",
  storageBucket: "todo-app-7449a.firebasestorage.app",
  messagingSenderId: "314602138101",
  appId: "1:314602138101:web:26478c2df46d96b04518bc"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// ✅ DOM elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const tasksRef = ref(db, "tasks");

// --- CREATE NEW TASK ---
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  // Push new task to Firebase
  const newTaskRef = push(tasksRef);
  set(newTaskRef, {
    text: taskText,
    completed: false
  });

  taskInput.value = "";
}

// --- DISPLAY TASKS IN REALTIME ---
onValue(tasksRef, (snapshot) => {
  taskList.innerHTML = "";
  if (snapshot.exists()) {
    const data = snapshot.val();
    Object.entries(data).forEach(([id, task]) => {
      const listItem = document.createElement("li");
      listItem.className = "task-item";
      const span = document.createElement("span");
      span.textContent = task.text;
      if (task.completed) span.classList.add("completed-text");

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "delete-btn text-xl ml-4";
      deleteBtn.innerHTML = "&times;";

      // Toggle complete
      span.addEventListener("click", () => {
        set(ref(db, "tasks/" + id), {
          text: task.text,
          completed: !task.completed
        });
      });

      // Delete task
      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        remove(ref(db, "tasks/" + id));
      });

      listItem.appendChild(span);
      listItem.appendChild(deleteBtn);
      taskList.appendChild(listItem);
    });
  } else {
    taskList.innerHTML =
      '<li class="text-center text-gray-500">No tasks yet!</li>';
  }
});

// --- EVENT LISTENERS ---
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});
