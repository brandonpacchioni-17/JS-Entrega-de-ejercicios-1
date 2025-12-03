const ta = document.getElementById("text");
const wordsEl = document.getElementById("words");
const charsEl = document.getElementById("chars");

function update(){
  const text = ta.value;
  const trimmed = text.trim();
  const words = trimmed === "" ? 0 : trimmed.split(/\s+/).length;
  const chars = text.replace(/\s/g, "").length;
  wordsEl.textContent = String(words);
  charsEl.textContent = String(chars);
}
ta.addEventListener("input", update);
update();