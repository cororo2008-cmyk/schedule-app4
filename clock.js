function updateClock() {
  const now = new Date();
  const time =
    String(now.getHours()).padStart(2, "0") + ":" +
    String(now.getMinutes()).padStart(2, "0") + ":" +
    String(now.getSeconds()).padStart(2, "0");

  document.getElementById("clock").textContent = time;
}

setInterval(updateClock, 1000);
updateClock();