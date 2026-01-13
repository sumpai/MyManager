const STORAGE_KEY = "suppliers";

function loadSuppliers() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) return JSON.parse(raw);

  const seeded = [
    { id: 1, name: "Atlas Supply", email: "atlas@supply.ma", phone: "0612345678", city: "Casablanca" },
    { id: 2, name: "Rabat Tech", email: "contact@rabattech.ma", phone: "0623456789", city: "Rabat" },
    { id: 3, name: "Marrakech Distrib", email: "info@md.ma", phone: "0634567890", city: "Marrakech" },
    { id: 4, name: "Tanger Import", email: "tanger@import.ma", phone: "0645678901", city: "Tanger" },
    { id: 5, name: "Agadir Partners", email: "hello@agadirpartners.ma", phone: "0656789012", city: "Agadir" }
  ];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
  return seeded;
}

function saveSuppliers() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(suppliers));
}

let suppliers = loadSuppliers();

// DOM
const tableBody = document.getElementById("suppliersTableBody");
const form = document.getElementById("supplierForm");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");
const exportBtn = document.getElementById("exportCSVBtn");

// Edit state
let editMode = false;
let editId = null;

// Pagination
let currentPage = 1;
const rowsPerPage = 5;

function getFilteredSuppliers() {
  let filtered = [...suppliers];

  const q = (searchInput.value || "").toLowerCase().trim();
  if (q) {
    filtered = filtered.filter(s =>
      s.name.toLowerCase().includes(q) || s.city.toLowerCase().includes(q)
    );
  }

  if (sortSelect.value === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }
  if (sortSelect.value === "city") {
    filtered.sort((a, b) => a.city.localeCompare(b.city));
  }

  return filtered;
}

function renderSuppliers() {
  const filtered = getFilteredSuppliers();
  const maxPage = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  if (currentPage > maxPage) currentPage = maxPage;

  const start = (currentPage - 1) * rowsPerPage;
  const pageItems = filtered.slice(start, start + rowsPerPage);

  tableBody.innerHTML = "";

  pageItems.forEach(s => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${s.id}</td>
      <td>${s.name}</td>
      <td>${s.email}</td>
      <td>${s.phone}</td>
      <td>${s.city}</td>
      <td>
        <button class="edit-btn" data-id="${s.id}">Modifier</button>
        <button class="delete-btn" data-id="${s.id}">Supprimer</button>
        <button class="details-btn" data-id="${s.id}">Voir détails</button>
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
      if (confirm("Supprimer ce fournisseur ?")) {
        suppliers = suppliers.filter(s => s.id !== id);
        saveSuppliers();
        renderSuppliers();
      }
    };
  });

  document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.onclick = () => {
      const id = Number(btn.dataset.id);
      const s = suppliers.find(x => x.id === id);
      if (!s) return;

      document.getElementById("name").value = s.name;
      document.getElementById("email").value = s.email;
      document.getElementById("phone").value = s.phone;
      document.getElementById("city").value = s.city;

      editMode = true;
      editId = id;
      form.querySelector("button[type='submit']").textContent = "Mettre à jour";
    };
  });

  document.querySelectorAll(".details-btn").forEach(btn => {
    btn.onclick = () => {
      const id = Number(btn.dataset.id);
      window.location.href = `supplier_detail.html?id=${id}`;
    };
  });
}

// Create / Update
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const city = document.getElementById("city").value.trim();

  if (!name || !email || !phone || !city) return;

  if (editMode) {
    const s = suppliers.find(x => x.id === editId);
    if (s) {
      s.name = name;
      s.email = email;
      s.phone = phone;
      s.city = city;
    }
    editMode = false;
    editId = null;
    form.querySelector("button[type='submit']").textContent = "Ajouter";
  } else {
    const newId = suppliers.length ? Math.max(...suppliers.map(s => s.id)) + 1 : 1;
    suppliers.push({ id: newId, name, email, phone, city });
  }

  saveSuppliers();
  form.reset();
  renderSuppliers();
});

// Controls
searchInput.oninput = () => { currentPage = 1; renderSuppliers(); };
sortSelect.onchange = () => renderSuppliers();

prevBtn.onclick = () => {
  if (currentPage > 1) {
    currentPage--;
    renderSuppliers();
  }
};

nextBtn.onclick = () => {
  const maxPage = Math.max(1, Math.ceil(getFilteredSuppliers().length / rowsPerPage));
  if (currentPage < maxPage) {
    currentPage++;
    renderSuppliers();
  }
};

// CSV Export
exportBtn.onclick = () => {
  const headers = ["ID", "Nom", "Email", "Téléphone", "Ville"];
  let csv = headers.join(",") + "\n";

  suppliers.forEach(s => {
    csv += `${s.id},${escapeCsv(s.name)},${escapeCsv(s.email)},${escapeCsv(s.phone)},${escapeCsv(s.city)}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "fournisseurs.csv";
  a.click();
};

function escapeCsv(value) {
  const s = String(value ?? "");
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replaceAll('"', '""')}"`;
  }
  return s;
}

renderSuppliers();
