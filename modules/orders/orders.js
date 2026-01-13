// Storage helpers
const STORAGE_KEY = "orders";

function loadOrders() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) return JSON.parse(raw);

  // Seed data (first run)
  const seeded = [
    { id: 1, customer: "Client A", date: "2026-01-10", status: "Pending", total: 1200 },
    { id: 2, customer: "Client B", date: "2026-01-11", status: "Completed", total: 450 },
    { id: 3, customer: "Client C", date: "2026-01-12", status: "Cancelled", total: 900 },
    { id: 4, customer: "Client A", date: "2026-01-13", status: "Pending", total: 300 }
  ];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
  return seeded;
}

function saveOrders() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

let orders = loadOrders();

// DOM
const tableBody = document.getElementById("ordersTableBody");
const form = document.getElementById("orderForm");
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

function getFilteredOrders() {
  let filtered = [...orders];

  // Filter by customer
  const q = (searchInput.value || "").toLowerCase().trim();
  if (q) {
    filtered = filtered.filter(o => o.customer.toLowerCase().includes(q));
  }

  // Sort
  if (sortSelect.value === "date") {
    filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
  }
  if (sortSelect.value === "total") {
    filtered.sort((a, b) => Number(a.total) - Number(b.total));
  }

  return filtered;
}

function renderOrders() {
  const filtered = getFilteredOrders();
  const maxPage = Math.max(1, Math.ceil(filtered.length / rowsPerPage));

  if (currentPage > maxPage) currentPage = maxPage;

  const start = (currentPage - 1) * rowsPerPage;
  const paginated = filtered.slice(start, start + rowsPerPage);

  tableBody.innerHTML = "";

  paginated.forEach(order => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${order.id}</td>
      <td>${order.customer}</td>
      <td>${order.date}</td>
      <td>
  <span class="${
    order.status === 'Completed' ? 'bg-green-100 text-green-700' :
    order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
    'bg-red-100 text-red-700'
  } px-3 py-1 rounded-full text-sm font-semibold">
    ${order.status}
  </span>
</td>

      <td>${order.total} MAD</td>
      <td>
        <button class="edit-btn" data-id="${order.id}">Modifier</button>
        <button class="delete-btn" data-id="${order.id}">Supprimer</button>
        <button class="details-btn" data-id="${order.id}">Voir détails</button>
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
      if (confirm("Supprimer cette commande ?")) {
        orders = orders.filter(o => o.id !== id);
        saveOrders();
        renderOrders();
      }
    };
  });

  document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.onclick = () => {
      const id = Number(btn.dataset.id);
      const o = orders.find(x => x.id === id);
      if (!o) return;

      document.getElementById("customer").value = o.customer;
      document.getElementById("date").value = o.date;
      document.getElementById("status").value = o.status;
      document.getElementById("total").value = o.total;

      editMode = true;
      editId = id;
      form.querySelector("button[type='submit']").textContent = "Mettre à jour";
    };
  });

  document.querySelectorAll(".details-btn").forEach(btn => {
    btn.onclick = () => {
      const id = Number(btn.dataset.id);
	window.location.href = `order_detail.html?id=${id}`;
    };
  });
}

// Create / Update
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const customer = document.getElementById("customer").value.trim();
  const date = document.getElementById("date").value;
  const status = document.getElementById("status").value;
  const total = Number(document.getElementById("total").value);

  if (!customer || !date || !status || Number.isNaN(total)) return;

  if (editMode) {
    const o = orders.find(x => x.id === editId);
    if (o) {
      o.customer = customer;
      o.date = date;
      o.status = status;
      o.total = total;
    }
    editMode = false;
    editId = null;
    form.querySelector("button[type='submit']").textContent = "Ajouter";
  } else {
    const newId = orders.length ? Math.max(...orders.map(o => o.id)) + 1 : 1;
    orders.push({ id: newId, customer, date, status, total });
  }

  saveOrders();
  form.reset();
  renderOrders();
});

// Controls
searchInput.oninput = () => { currentPage = 1; renderOrders(); };
sortSelect.onchange = () => renderOrders();

prevBtn.onclick = () => {
  if (currentPage > 1) {
    currentPage--;
    renderOrders();
  }
};

nextBtn.onclick = () => {
  const maxPage = Math.max(1, Math.ceil(getFilteredOrders().length / rowsPerPage));
  if (currentPage < maxPage) {
    currentPage++;
    renderOrders();
  }
};

// Export CSV
exportBtn.onclick = () => {
  const headers = ["ID", "Client", "Date", "Status", "Total"];
  let csv = headers.join(",") + "\n";
  orders.forEach(o => {
    csv += `${o.id},${escapeCsv(o.customer)},${o.date},${o.status},${o.total}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "commandes.csv";
  a.click();
};

function escapeCsv(value) {
  const s = String(value ?? "");
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replaceAll('"', '""')}"`;
  }
  return s;
}

renderOrders();
