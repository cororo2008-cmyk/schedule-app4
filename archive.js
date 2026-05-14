let archives = [];

/* ===== アーカイブ追加 ===== */
function addArchive(data) {

  archives.push(data);

  saveArchives();

  renderArchives();
}

/* ===== 表示 ===== */
function renderArchives() {

  const list =
  document.getElementById("archive-list");

if (!list) return;

list.innerHTML = "";

  archives.forEach(data => {

    const div =
      document.createElement("div");

    div.classList.add("task");

    div.innerHTML = `

      <h3>
        📚 ${data.name}
      </h3>

      <p>
        完了:
        ${data.amount} / ${data.amount}
      </p>

      <p>
        COMPLETE 🌟
      </p>

      <button class="delete-btn">
        🗑 削除
      </button>
    `;

    /* 削除 */
    div
      .querySelector(".delete-btn")
      .addEventListener("click", () => {

        archives =
          archives.filter(a => a !== data);

        saveArchives();

        renderArchives();
      });

    list.appendChild(div);

  });
}

/* ===== 保存 ===== */
function saveArchives() {

  localStorage.setItem(
    "archives",
    JSON.stringify(archives)
  );
}

/* ===== 読み込み ===== */
function loadArchives() {

  const saved =
    JSON.parse(localStorage.getItem("archives"));

  if (!saved) return;

  archives = saved;

  renderArchives();
}

loadArchives();