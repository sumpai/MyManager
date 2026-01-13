const STORAGE_KEY = "products";

function loadProducts() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) return JSON.parse(raw);

  // Seed on first run
  const seeded = [
    { id: 1, name: "Clavier", price: 250, stock: 15 },
    { id: 2, name: "Souris", price: 120, stock: 40 },
    { id: 3, name: "Écran", price: 1800, stock: 8 },
    { id: 4, name: "Casque", price: 300, stock: 25 },
    { id: 5, name: "Webcam", price: 500, stock: 12 },
    { id: 6, name: "Micro", price: 450, stock: 18 }
  ];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
  return seeded;
}

function saveProducts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

let products = loadProducts();

const tableBody = document.getElementById("productsTableBody");
const form = document.getElementById("productForm");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

let editMode = false;
let editId = null;

let currentPage = 1;
const rowsPerPage = 3;

function getFilteredProducts() {
  let filtered = [...products];

  const search = (searchInput?.value || "").toLowerCase().trim();
  if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search));

  if (sortSelect?.value === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
  if (sortSelect?.value === "price") filtered.sort((a, b) => Number(a.price) - Number(b.price));

  return filtered;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  const maxPage = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  if (currentPage > maxPage) currentPage = maxPage;

  const start = (currentPage - 1) * rowsPerPage;
  const paginated = filtered.slice(start, start + rowsPerPage);

  tableBody.innerHTML = "";

  paginated.forEach(product => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${product.id}</td>
      <td>${product.name}</td>
      <td>${product.price} DH</td>
      <td>${product.stock}</td>
      <td>
        <button class="edit-btn" data-id="${product.id}">Modifier</button>
        <button class="delete-btn" data-id="${product.id}">Supprimer</button>
        <button class="details-btn" data-id="${product.id}">Voir détails</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });

  if (pageInfo) pageInfo.textContent = `Page ${currentPage} / ${maxPage}`;

  attachEvents();
}

function attachEvents() {
  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.onclick = () => {
      const id = Number(btn.dataset.id);
      if (confirm("Supprimer ce produit ?")) {
        products = products.filter(p => p.id !== id);
        saveProducts();
        renderProducts();
      }
    };
  });

  document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.onclick = () => {
      const id = Number(btn.dataset.id);
      const p = products.find(x => x.id === id);
      if (!p) return;

      document.getElementById("name").value = p.name;
      document.getElementById("price").value = p.price;
      document.getElementById("stock").value = p.stock;

      editMode = true;
      editId = id;
    };
  });

  document.querySelectorAll(".details-btn").forEach(btn => {
    btn.onclick = () => {
      const id = Number(btn.dataset.id);
      window.location.href = `product_detail.html?id=${id}`;
    };
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const price = Number(document.getElementById("price").value);
  const stock = Number(document.getElementById("stock").value);

  if (!name || Number.isNaN(price) || Number.isNaN(stock)) return;

  if (editMode) {
    const p = products.find(x => x.id === editId);
    if (p) {
      p.name = name;
      p.price = price;
      p.stock = stock;
    }
    editMode = false;
    editId = null;
  } else {
    const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
    products.push({ id: newId, name, price, stock });
  }

  saveProducts();
  form.reset();
  renderProducts();
});

if (searchInput) {
  searchInput.oninput = () => { currentPage = 1; renderProducts(); };
}
if (sortSelect) sortSelect.onchange = () => renderProducts();

if (prevBtn) {
  prevBtn.onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      renderProducts();
    }
  };
}

if (nextBtn) {
  nextBtn.onclick = () => {
    const maxPage = Math.max(1, Math.ceil(getFilteredProducts().length / rowsPerPage));
    if (currentPage < maxPage) {
      currentPage++;
      renderProducts();
    }
  };
}

renderProducts();
