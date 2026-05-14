let homeworks = [];

/* ===== 提出物追加 ===== */

function addHomework() {

  const name =
    document.getElementById("hw-name").value;

  const amount =
    Number(
      document.getElementById("hw-amount").value
    );

  const startValue =
    document.getElementById("hw-start").value;

  const endValue =
    document.getElementById("hw-end").value;

  const holiday =
    Number(
      document.getElementById("hw-holiday").value
    );

  if (
    !name ||
    !amount ||
    !startValue ||
    !endValue
  ) {

    alert("全部入力してね");

    return;

  }

  const start =
    new Date(startValue);

  const end =
    new Date(endValue);

  /* 日数 */

  const diffTime =
    end - start;

  const diffDays =
    Math.ceil(
      diffTime /
      (1000 * 60 * 60 * 24)
    ) + 1;

  /* 勉強日 */

  const studyDays =
    diffDays - holiday;

  /* 1日量 */

  const daily =
    Math.ceil(
      amount / studyDays
    );

  const homeworkData = {

    name,
    amount,

    start: startValue,
    end: endValue,

    holiday,
    studyDays,
    daily,

    progress: 0,

    completed: false

  };

  homeworks.push(homeworkData);

  saveHomeworkData();

  renderHomework();

  /* リセット */

  document.getElementById("hw-name").value = "";

  document.getElementById("hw-amount").value = "";

  document.getElementById("hw-holiday").value = "";

}

/* ===== 表示 ===== */

function createHomeworkElement(data) {

  const homework =
    document.createElement("div");

  homework.classList.add("task");

  /* ===== 締切判定 ===== */

  const today =
    new Date();

  const endDate =
    new Date(data.end);

  const remainDays =
    Math.ceil(
      (endDate - today)
      / (1000 * 60 * 60 * 24)
    );

  /* ===== 発光 ===== */

  if (data.completed) {

    homework.classList.add(
      "rainbow-glow"
    );

  }

  else if (remainDays <= 3) {

    homework.classList.add(
      "red-glow"
    );

  }

  else if (remainDays <= 7) {

    homework.classList.add(
      "yellow-glow"
    );

  }

  else {

    homework.classList.add(
      "green-glow"
    );

  }

  /* ===== パーセント ===== */

  const percent =
    Math.floor(
      (data.progress / data.amount) * 100
    );

  homework.innerHTML = `

    <h3>
      ${data.name}
    </h3>

    <p>
      進捗:
      ${data.progress}
      /
      ${data.amount}
    </p>

    <p>
      残り:
      ${data.amount - data.progress}
    </p>

    <p>
      1日あたり:
      ${data.daily}
    </p>

    <div class="progress-container">

      <div
        class="homework-progress-bar"
        style="width:${percent}%"
      ></div>

    </div>

    <p>
      ${percent}%
    </p>

    ${
      data.completed
      ? "<h2>🌟 COMPLETE! 🌟</h2>"
      : ""
    }

    <div class="task-buttons">

      <button
        class="edit-btn add-progress-btn"
      >
        ＋進めた
      </button>

      <button
        class="delete-btn"
      >
        🗑 削除
      </button>

    </div>

  `;

  /* ===== 進捗追加 ===== */

  homework
    .querySelector(".add-progress-btn")
    .addEventListener("click", () => {

      const add =
        Number(
          prompt(
            "どれくらい進めた？"
          )
        );

      if (!add) return;

      data.progress += add;

      /* 超過防止 */

      if (
        data.progress > data.amount
      ) {

        data.progress =
          data.amount;

      }

      /* コイン */

      studyCoin += add;

      /* COMPLETE */

      if (
        data.progress >= data.amount &&
        !data.completed
      ) {

        data.completed = true;

        studyCoin += 10;

        alert(
          "🌟 提出物完成！ +10コイン！"
        );

        addArchive(data);

        homeworks =
          homeworks.filter(
            h => h !== data
          );

      }

      updateCoins();

      saveHomeworkData();

      renderHomework();

    });

  /* ===== 削除 ===== */

  homework
    .querySelector(".delete-btn")
    .addEventListener("click", () => {

      homeworks =
        homeworks.filter(
          h => h !== data
        );

      saveHomeworkData();

      renderHomework();

    });

  document
    .getElementById("homework-list")
    .appendChild(homework);

}

/* ===== 今日やる量 ===== */

function updateDailyHomework() {

  const area =
    document.getElementById(
      "daily-homework"
    );

  area.innerHTML = "";

  if (homeworks.length === 0)
    return;

  homeworks.forEach(hw => {

    if (hw.completed) return;

    const div =
      document.createElement("div");

    div.classList.add(
      "daily-item"
    );

    div.innerHTML = `

      📚 ${hw.name}<br>

      今日やる量:
      ${hw.daily}

    `;

    area.appendChild(div);

  });

}

/* ===== 更新 ===== */

function renderHomework() {

  const list =
    document.getElementById(
      "homework-list"
    );

  if (!list) return;

  list.innerHTML = "";

  homeworks.forEach(
    createHomeworkElement
  );

  updateDailyHomework();

}

/* ===== 保存 ===== */

function saveHomeworkData() {

  localStorage.setItem(
    "homeworks",
    JSON.stringify(homeworks)
  );

}

/* ===== 読み込み ===== */

function loadHomework() {

  const saved =
    JSON.parse(
      localStorage.getItem(
        "homeworks"
      )
    );

  if (!saved) return;

  homeworks = saved;

  renderHomework();

}

loadHomework();

/* ===== 全削除 ===== */

function clearHomework() {

  if (
    !confirm("全部消す？")
  ) return;

  localStorage.removeItem(
    "homeworks"
  );

  homeworks = [];

  renderHomework();

}