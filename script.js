function showPage(pageId) {
  document.querySelectorAll("main section").forEach(s => s.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");

  document.querySelectorAll("nav button").forEach(b => b.classList.remove("active"));
}

/* ===== DATA TREE ===== */
let familyTree = {
  me: { name: "AKU" },
  siblings: [],
  parents: [
    { id: 1, name: "Ayah" },
    { id: 2, name: "Ibu" }
  ],
  grandparents: [
    { id: 3, name: "Kakek" },
    { id: 4, name: "Nenek" }
  ]
};

/* ===== LOAD & SAVE ===== */
function saveData() {
  localStorage.setItem("familyTree", JSON.stringify(familyTree));
}

function loadData() {
  const data = localStorage.getItem("familyTree");
  if (data) familyTree = JSON.parse(data);
  renderAll();
}

window.onload = loadData;

/* ===== RENDER ===== */
function renderAll() {
  renderGroup("siblings", "siblings");
}

function renderGroup(key, containerId) {
  const c = document.getElementById(containerId);
  if (!c) return;

  c.innerHTML = "";
  familyTree[key].forEach(p => {
    const div = document.createElement("div");
    div.className = "node sibling";
    div.innerHTML = `
      ${p.name}
      <button class="delete-btn" onclick="deletePerson('${key}', ${p.id})">✖</button>
    `;
    c.appendChild(div);
  });
}

/* ===== ADD SIBLING (SUBLEVEL 2 & 3) ===== */
function addSibling() {
  const name = document.getElementById("siblingName").value;
  if (!name) return alert("Nama tidak boleh kosong");

  familyTree.siblings.push({
    id: Date.now(),
    name
  });

  saveData();
  renderAll();
  document.getElementById("siblingName").value = "";
}

/* ===== DELETE PERSON ===== */
function deletePerson(role, id) {
  if (!confirm("Yakin hapus data ini?")) return;

  familyTree[role] = familyTree[role].filter(p => p.id !== id);
  saveData();
  renderAll();
}
