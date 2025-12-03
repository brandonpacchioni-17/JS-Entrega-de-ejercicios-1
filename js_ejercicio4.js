const data = ["Perro", "Gato", "Pez", "Caballo", "Gallina", "Tortuga", "Canario"];
const listEl = document.getElementById("items");
const searchEl = document.getElementById("search");

function render(filter=""){
  listEl.innerHTML = "";
  const f = filter.toLowerCase();
  data.filter(x => x.toLowerCase().includes(f)).forEach(item=>{
    const li = document.createElement("li");
    li.textContent = item;
    listEl.appendChild(li);
  });
}
searchEl.addEventListener("input", (e)=> render(e.target.value));
render();