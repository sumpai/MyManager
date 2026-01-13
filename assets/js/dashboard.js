// Load data from localStorage
const products = JSON.parse(localStorage.getItem("products")) || [];
const orders = JSON.parse(localStorage.getItem("orders")) || [];
const categories = JSON.parse(localStorage.getItem("categories")) || [];

// ---- KPI CARDS ----
document.getElementById("totalProducts").innerText = products.length;
document.getElementById("totalOrders").innerText = orders.length;

const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
document.getElementById("totalRevenue").innerText = totalRevenue + " MAD";

// Orders by status
const statusCount = { Pending: 0, Completed: 0, Cancelled: 0 };
orders.forEach(o => {
  if (statusCount[o.status] !== undefined) statusCount[o.status]++;
});

// Products by category
const productsByCategory = {};
products.forEach(p => {
  const cat = p.category || "Autre";
  productsByCategory[cat] = (productsByCategory[cat] || 0) + 1;
});

// ---- CHART 1 : Orders by Status (Pie) ----
new Chart(document.getElementById("ordersStatusChart"), {
  type: "pie",
  data: {
    labels: Object.keys(statusCount),
    datasets: [{
      data: Object.values(statusCount),
    }]
  }
});

// ---- CHART 2 : Revenue per Order (Bar) ----
new Chart(document.getElementById("revenueChart"), {
  type: "bar",
  data: {
    labels: orders.map(o => "Order " + o.id),
    datasets: [{
      label: "Revenue",
      data: orders.map(o => o.total)
    }]
  }
});

// ---- CHART 3 : Products per Category (Doughnut) ----
new Chart(document.getElementById("categoryChart"), {
  type: "doughnut",
  data: {
    labels: Object.keys(productsByCategory),
    datasets: [{
      data: Object.values(productsByCategory)
    }]
  }
});

// ---- CHART 4 : Orders over time (Line) ----
new Chart(document.getElementById("ordersLineChart"), {
  type: "line",
  data: {
    labels: orders.map(o => o.date),
    datasets: [{
      label: "Orders",
      data: orders.map(() => 1)
    }]
  }
});

// ---- CHART 5 : Products Stock (Scatter) ----
new Chart(document.getElementById("stockScatterChart"), {
  type: "scatter",
  data: {
    datasets: [{
      label: "Stock vs Price",
      data: products.map(p => ({ x: p.stock, y: p.price }))
    }]
  }
});
