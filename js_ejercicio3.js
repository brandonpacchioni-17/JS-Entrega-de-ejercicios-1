const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

function createItem(text){
  const li = document.createElement("li");
  li.textContent = text + " ";
  const del = document.createElement("button");
  del.textContent = "Eliminar";
  del.addEventListener("click", () => li.remove());
  del.style.marginLeft = "0.5rem";
  li.appendChild(del);
  return li;
}

function addItem(){
  const text = input.value.trim();
  if(!text) return;
  list.appendChild(createItem(text));
  input.value = "";
  input.focus();
}

addBtn.addEventListener("click", addItem);
input.addEventListener("keydown", (e)=>{
  if(e.key === "Enter") addItem();
});