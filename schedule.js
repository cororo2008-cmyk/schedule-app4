function createTaskElement(taskData) {

  const schedule = document.querySelector(".schedule");

  const task = document.createElement("div");
  task.classList.add("task");

  task.style.background = taskData.color;

  /* 達成済み復元 */
  if (taskData.completed) {
    task.classList.add("completed");
  }

  task.innerHTML = `
    <span>${taskData.start}〜${taskData.end}</span>

    <p>${taskData.name}</p>

    <div class="task-buttons">

      <button class="complete-btn">
        ${taskData.completed ? "✔ 達成済み" : "✅ 完了"}
      </button>

      <button class="edit-btn">
        ✏ 編集
      </button>

      <button class="delete-btn">
        🗑 削除
      </button>

    </div>
  `;

  /* ===== 完了 ===== */
  const completeBtn =
    task.querySelector(".complete-btn");

  completeBtn.addEventListener("click", () => {

    /* 二重取得防止 */
    if (task.classList.contains("completed")) return;

    task.classList.add("completed");

    /* 勉強コインだけ増やす */
    studyCoin += 1;

    updateCoins();

    completeBtn.textContent = "✔ 達成済み";

    saveTasks();
  });

  /* ===== 編集 ===== */
  const editBtn =
    task.querySelector(".edit-btn");

  editBtn.addEventListener("click", () => {

    const newName = prompt(
      "予定を編集",
      task.querySelector("p").textContent
    );

    if (!newName) return;

    task.querySelector("p").textContent = newName;

    saveTasks();
  });

  /* ===== 削除 ===== */
  const deleteBtn =
    task.querySelector(".delete-btn");

  deleteBtn.addEventListener("click", () => {

    task.remove();

    saveTasks();
  });

  schedule.appendChild(task);
}

/* ===== 追加 ===== */
function addTask() {

  const start =
    document.getElementById("start-time").value;

  const end =
    document.getElementById("end-time").value;

  const name =
    document.getElementById("task-name").value;

  const color =
    document.getElementById("task-color").value;

  if (!start || !end || !name) {
    alert("全部入力してね");
    return;
  }

  createTaskElement({
    start,
    end,
    name,
    color,
    completed: false
  });

  saveTasks();

  /* 入力リセット */
  document.getElementById("task-name").value = "";
}

/* ===== 保存 ===== */
function saveTasks() {

  const tasks = [];

  document.querySelectorAll(".task")
    .forEach(task => {

      const time =
        task.querySelector("span")
        .textContent
        .split("〜");

      tasks.push({

        start: time[0],

        end: time[1],

        name:
          task.querySelector("p").textContent,

        color:
          task.style.background,

        completed:
          task.classList.contains("completed")

      });

    });

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );
}

/* ===== 読み込み ===== */
function loadTasks() {

  const saved =
    JSON.parse(localStorage.getItem("tasks"));

  if (!saved) return;

  saved.forEach(createTaskElement);
}

loadTasks();