let products = [
  { id: 1, name: "Clavier", price: 250, stock: 15 },
  { id: 2, name: "Souris", price: 120, stock: 40 },
  { id: 3, name: "Écran", price: 1800, stock: 8 },
  { id: 4, name: "Casque", price: 300, stock: 25 },
  { id: 5, name: "Webcam", price: 500, stock: 12 },
  { id: 6, name: "Micro", price: 450, stock: 18 }
];

const tableBody = document.getElementById("productsTableBody");
const form = document.getElementById("productForm");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

let editMode = false;
let editId = null;

// Pagination
let currentPage = 1;
const rowsPerPage = 3;

function getFilteredProducts() {
  let filtered = [...products];

  // Filter
  const search = searchInput.value.toLowerCase();
  if (search) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(search)
    );
  }

  // Sort
  if (sortSelect.value === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortSelect.value === "price") {
    filtered.sort((a, b) => a.price - b.price);
  }

  return filtered;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginated = filtered.slice(start, end);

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

  pageInfo.textContent = `Page ${currentPage} / ${Math.ceil(filtered.length / rowsPerPage)}`;

  attachEvents();
}

function attachEvents() {
  // DELETE
  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.onclick = () => {
      const id = parseInt(btn.dataset.id);
      if (confirm("Supprimer ce produit ?")) {
        products = products.filter(p => p.id !== id);
        renderProducts();
      }
    };
  });

  // EDIT
  document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.onclick = () => {
      const product = products.find(p => p.id == btn.dataset.id);
      document.getElementById("name").value = product.name;
      document.getElementById("price").value = product.price;
      document.getElementById("stock").value = product.stock;
      editMode = true;
      editId = product.id;
    };
  });

  // DETAILS
  document.querySelectorAll(".details-btn").forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.id;
      // Chemin relatif correct
      window.location.href = `product_detail.html?id=${id}`;
    };
  });
}


// Export CSV
const exportBtn = document.getElementById("exportCSVBtn");
exportBtn.onclick = () => {
  const headers = ["ID", "Nom", "Prix", "Stock"];
  let csvContent = headers.join(",") + "\n";

  products.forEach(p => {
    csvContent += `${p.id},${p.name},${p.price},${p.stock}\n`;
  });

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "produits.csv");
  link.click();
};

// Voir détails (nouvelle page)
document.querySelectorAll(".details-btn").forEach(btn => {
  btn.onclick = () => {
    const id = btn.dataset.id;
    window.location.href = `product_detail.html?id=${id}`;
  };
});


// CREATE / UPDATE
form.addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const stock = document.getElementById("stock").value;

  if (editMode) {
    const p = products.find(p => p.id === editId);
    p.name = name;
    p.price = price;
    p.stock = stock;
    editMode = false;
    editId = null;
  } else {
    products.push({
      id: products.length + 1,
      name,
      price,
      stock
    });
  }

  form.reset();
  renderProducts();
});

// Controls
searchInput.oninput = () => {
  currentPage = 1;
  renderProducts();
};

sortSelect.onchange = () => renderProducts();

prevBtn.onclick = () => {
  if (currentPage > 1) {
    currentPage--;
    renderProducts();
  }
};

nextBtn.onclick = () => {
  const maxPage = Math.ceil(getFilteredProducts().length / rowsPerPage);
  if (currentPage < maxPage) {
    currentPage++;
    renderProducts();
  }
};

renderProducts();
