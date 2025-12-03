function randomHex() {
  const n = Math.floor(Math.random() * 0xFFFFFF);
  return "#" + n.toString(16).padStart(6, "0");
}

document.getElementById("changeColorBtn").addEventListener("click", () => {
  const color = randomHex();
  document.body.style.backgroundColor = color;
  document.getElementById("colorValue").textContent = color;
});