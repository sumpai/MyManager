const STORAGE_KEY = "categories";

function loadCategories() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) return JSON.parse(raw);

  const seeded = [
    { id: 1, name: "Informatique", description: "PC, accessoires, périphériques" },
    { id: 2, name: "Audio", description: "Casques, micros, enceintes" },
    { id: 3, name: "Gaming", description: "Consoles, jeux, accessoires" },
    { id: 4, name: "Bureautique", description: "Impression, papier, fournitures" },
    { id: 5, name: "Réseau", description: "Routeurs, câbles, Wi-Fi" }
  ];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
  return seeded;
}

function saveCategories() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
}

let categories = loadCategories();

// DOM
const tableBody = document.getElementById("categoriesTableBody");
const form = document.getElementById("categoryForm");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");
const exportBtn = document.getElementById("exportCSVBtn");

// Edit
let editMode = false;
let editId = null;

// Pagination
let currentPage = 1;
const rowsPerPage = 5;

function getFilteredCategories() {
  let filtered = [...categories];

  const q = (searchInput.value || "").toLowerCase().trim();
  if (q) {
    filtered = filtered.filter(c => c.name.toLowerCase().includes(q));
  }

  if (sortSelect.value === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  return filtered;
}

function renderCategories() {
  const filtered = getFilteredCategories();
  const maxPage = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  if (currentPage > maxPage) currentPage = maxPage;

  const start = (currentPage - 1) * rowsPerPage;
  const pageItems = filtered.slice(start, start + rowsPerPage);

  tableBody.innerHTML = "";

  pageItems.forEach(cat => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${cat.id}</td>
      <td>${cat.name}</td>
      <td>${cat.description}</td>
      <td>
        <button class="edit-btn" data-id="${cat.id}">Modifier</button>
        <button class="delete-btn" data-id="${cat.id}">Supprimer</button>
        <button class="details-btn" data-id="${cat.id}">Voir détails</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });

  pageInfo.textContent = `Page ${currentPage} / ${maxPage}`;
  attachRowEvents();
}

function attachRowEvents() {
  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.onclick = () => {
      const id = Number(btn.dataset.id);
      if (confirm("Supprimer cette catégorie ?")) {
        categories = categories.filter(c => c.id !== id);
        saveCategories();
        renderCategories();
      }
    };
  });

  document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.onclick = () => {
      const id = Number(btn.dataset.id);
      const c = categories.find(x => x.id === id);
      if (!c) return;

      document.getElementById("name").value = c.name;
      document.getElementById("description").value = c.description;

      editMode = true;
      editId = id;
      form.querySelector("button[type='submit']").textContent = "Mettre à jour";
    };
  });

  document.querySelectorAll(".details-btn").forEach(btn => {
    btn.onclick = () => {
      const id = Number(btn.dataset.id);
      window.location.href = `category_detail.html?id=${id}`;
    };
  });
}

// Create / Update
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const description = document.getElementById("description").value.trim();

  if (!name || !description) return;

  if (editMode) {
    const c = categories.find(x => x.id === editId);
    if (c) {
      c.name = name;
      c.description = description;
    }
    editMode = false;
    editId = null;
    form.querySelector("button[type='submit']").textContent = "Ajouter";
  } else {
    const newId = categories.length ? Math.max(...categories.map(c => c.id)) + 1 : 1;
    categories.push({ id: newId, name, description });
  }

  saveCategories();
  form.reset();
  renderCategories();
});

// Controls
searchInput.oninput = () => { currentPage = 1; renderCategories(); };
sortSelect.onchange = () => renderCategories();

prevBtn.onclick = () => {
  if (currentPage > 1) {
    currentPage--;
    renderCategories();
  }
};

nextBtn.onclick = () => {
  const maxPage = Math.max(1, Math.ceil(getFilteredCategories().length / rowsPerPage));
  if (currentPage < maxPage) {
    currentPage++;
    renderCategories();
  }
};

// CSV Export
exportBtn.onclick = () => {
  const headers = ["ID", "Nom", "Description"];
  let csv = headers.join(",") + "\n";

  categories.forEach(c => {
    csv += `${c.id},${escapeCsv(c.name)},${escapeCsv(c.description)}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "categories.csv";
  a.click();
};

function escapeCsv(value) {
  const s = String(value ?? "");
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replaceAll('"', '""')}"`;
  }
  return s;
}

renderCategories();
