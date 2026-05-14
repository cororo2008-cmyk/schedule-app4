/* ===== タブ ===== */
function showTab(tabId) {
  document.querySelectorAll(".tab-content")
    .forEach(tab => tab.classList.add("hidden"));

  document.getElementById(tabId)
    .classList.remove("hidden");
}

/* ===== 天気 ===== */

function setWeather(type) {

  const body = document.body;

  const isDark =
    body.classList.contains("dark-mode");

  /* ===== 通常 ===== */

  if (type === "normal") {

    /* 夜 */

    if (isDark) {

      body.style.background =
        "linear-gradient(to bottom, #0f172a, #111827)";

    }

    /* 昼 */

    else {

      body.style.background =
        "linear-gradient(to bottom, #8ec6ff, #34d399)";

    }

  }

  /* ===== 晴れ ===== */

  else if (type === "sunny") {

    body.style.background =
      "linear-gradient(to bottom, #7dd3fc, #38bdf8)";

  }

  /* ===== 雨 ===== */

  else if (type === "rainy") {

    body.style.background =
      "linear-gradient(to bottom, #60a5fa, #1e3a8a)";

  }

  /* ===== 曇り ===== */

  else if (type === "cloudy") {

    body.style.background =
      "linear-gradient(to bottom, #94a3b8, #475569)";

  }

  /* ===== 雪 ===== */

  else if (type === "snowy") {

    body.style.background =
      "linear-gradient(to bottom, #e0f2fe, #93c5fd)";

  }

}/* ===== テンプレ ===== */
function loadWeekdayTemplate() {
  alert("平日テンプレ");
}

function loadSaturdayTemplate() {
  alert("土曜テンプレ");
}

function loadSundayTemplate() {
  alert("日曜テンプレ");
}

/* ===== 自動ダークモード ===== */

function updateDarkMode() {

  const hour =
    new Date().getHours();

  const isDark =
    hour >= 19 || hour < 5;

  if (isDark) {

    document.body
      .classList.add("dark-mode");

  }

  else {

    document.body
      .classList.remove("dark-mode");

  }

}

/* 起動時 */

updateDarkMode();

/* 1分ごと更新 */

setInterval(
  updateDarkMode,
  60000
);