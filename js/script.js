const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const filterDateInput = document.getElementById("filterDate");
const notif = document.getElementById("notif");

let tasks = [];

function showNotif(message, type = "error") {
  notif.textContent = message;
  notif.className = "mb-3 px-4 py-2 rounded-lg text-sm font-medium";

  if (type === "error") {
    notif.classList.add("bg-red-100", "text-red-700", "border", "border-red-300");
  } else if (type === "success") {
    notif.classList.add("bg-green-100", "text-green-700", "border", "border-green-300");
  }

  notif.classList.remove("hidden");

  // otomatis hilang setelah 3 detik
  setTimeout(() => {
    notif.classList.add("hidden");
  }, 3000);
}

function renderTasks(filteredTasks = tasks) {
  taskList.innerHTML = "";
  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg px-3 py-2";

    const span = document.createElement("span");
    span.textContent = `${task.text} (📅 ${task.date})`;
    span.className = "text-gray-800";

    // tombol selesai
    const doneBtn = document.createElement("button");
    doneBtn.textContent = "✔";
    doneBtn.className = "text-green-500 hover:text-green-600 mx-2";
    doneBtn.onclick = () => {
      span.classList.toggle("line-through");
      span.classList.toggle("text-gray-400");
    };

    // tombol hapus
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✖";
    deleteBtn.className = "text-red-500 hover:text-red-600";
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      renderTasks();
      showNotif("Tugas berhasil dihapus", "success");
    };

    li.appendChild(span);
    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

function addTask() {
  const taskText = taskInput.value.trim();
  const taskDate = dateInput.value;

  // validasi
  if (taskText === "" && taskDate === "") {
    showNotif("Isi tugas dan pilih tanggal!");
    return;
  }
  if (taskText === "") {
    showNotif("Tugas tidak boleh kosong!");
    return;
  }
  if (taskDate === "") {
    showNotif("Tanggal harus dipilih!");
    return;
  }

  tasks.push({ text: taskText, date: taskDate });
  renderTasks();
  showNotif("Tugas berhasil ditambahkan", "success");

  taskInput.value = "";
  dateInput.value = "";
  taskInput.focus();
}

function filterTasks(type) {
  if (type === "all") {
    renderTasks();
  } else if (type === "today") {
    const today = new Date().toISOString().split("T")[0];
    const filtered = tasks.filter(task => task.date === today);
    renderTasks(filtered);
  }
}

function applyDateFilter() {
  const selectedDate = filterDateInput.value;
  if (!selectedDate) {
    showNotif("Pilih tanggal untuk filter!");
    return;
  }
  const filtered = tasks.filter(task => task.date === selectedDate);
  renderTasks(filtered);
}

// event listener
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});
dateInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});
