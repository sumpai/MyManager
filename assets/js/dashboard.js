// Example products data
const products = [
  { id: 1, name: "Clavier", price: 250, stock: 15 },
  { id: 2, name: "Souris", price: 120, stock: 40 },
  { id: 3, name: "Écran", price: 1800, stock: 8 },
  { id: 4, name: "Casque", price: 300, stock: 25 },
  { id: 5, name: "Webcam", price: 500, stock: 12 },
  { id: 6, name: "Micro", price: 450, stock: 18 }
];

// Update cards
document.getElementById("totalProducts").innerText = `Total produits: ${products.length}`;
document.getElementById("lowStock").innerText = `Produits stock faible: ${products.filter(p => p.stock < 15).length}`;
document.getElementById("totalStock").innerText = `Stock total: ${products.reduce((acc, p) => acc + p.stock, 0)}`;

// Bar Chart - Stock per product
const ctxBar = document.getElementById('barChart').getContext('2d');
new Chart(ctxBar, {
  type: 'bar',
  data: {
    labels: products.map(p => p.name),
    datasets: [{
      label: 'Stock par produit',
      data: products.map(p => p.stock),
      backgroundColor: 'rgba(54, 162, 235, 0.6)'
    }]
  }
});

// Pie Chart - Products in stock vs low stock
const lowStockCount = products.filter(p => p.stock < 15).length;
const highStockCount = products.length - lowStockCount;

const ctxPie = document.getElementById('pieChart').getContext('2d');
new Chart(ctxPie, {
  type: 'pie',
  data: {
    labels: ['Stock faible', 'Stock suffisant'],
    datasets: [{
      data: [lowStockCount, highStockCount],
      backgroundColor: ['rgba(255, 99, 132, 0.6)', 'rgba(75, 192, 192, 0.6)']
    }]
  }
});

// Line Chart - Price progression
const ctxLine = document.getElementById('lineChart').getContext('2d');
new Chart(ctxLine, {
  type: 'line',
  data: {
    labels: products.map(p => p.name),
    datasets: [{
      label: 'Prix par produit',
      data: products.map(p => p.price),
      borderColor: 'rgba(255, 159, 64, 1)',
      fill: false
    }]
  }
});
// Existing products array
let filteredProducts = [...products]; // copy for filtering

// Function to update all charts dynamically
function updateCharts(data) {
  // Update cards
  document.getElementById("totalProducts").innerText = `Total produits: ${data.length}`;
  document.getElementById("lowStock").innerText = `Produits stock faible: ${data.filter(p => p.stock < 15).length}`;
  document.getElementById("totalStock").innerText = `Stock total: ${data.reduce((acc, p) => acc + p.stock, 0)}`;

  // Destroy old charts if they exist
  if (window.barChart) window.barChart.destroy();
  if (window.pieChart) window.pieChart.destroy();
  if (window.lineChart) window.lineChart.destroy();
  if (window.donutChart) window.donutChart.destroy();
  if (window.scatterChart) window.scatterChart.destroy();

  // Bar Chart
  const ctxBar = document.getElementById('barChart').getContext('2d');
  window.barChart = new Chart(ctxBar, {
    type: 'bar',
    data: {
      labels: data.map(p => p.name),
      datasets: [{ label: 'Stock par produit', data: data.map(p => p.stock), backgroundColor: 'rgba(54, 162, 235, 0.6)' }]
    }
  });

  // Pie Chart
  const lowStockCount = data.filter(p => p.stock < 15).length;
  const highStockCount = data.length - lowStockCount;
  const ctxPie = document.getElementById('pieChart').getContext('2d');
  window.pieChart = new Chart(ctxPie, {
    type: 'pie',
    data: { labels: ['Stock faible', 'Stock suffisant'], datasets: [{ data: [lowStockCount, highStockCount], backgroundColor: ['rgba(255,99,132,0.6)','rgba(75,192,192,0.6)'] }] }
  });

  // Line Chart
  const ctxLine = document.getElementById('lineChart').getContext('2d');
  window.lineChart = new Chart(ctxLine, {
    type: 'line',
    data: { labels: data.map(p => p.name), datasets: [{ label: 'Prix par produit', data: data.map(p => p.price), borderColor: 'rgba(255,159,64,1)', fill: false }] }
  });

  // Donut Chart – Price ranges
  const cheap = data.filter(p => p.price < 200).length;
  const mid = data.filter(p => p.price >= 200 && p.price < 500).length;
  const expensive = data.filter(p => p.price >= 500).length;
  const ctxDonut = document.getElementById('donutChart').getContext('2d');
  window.donutChart = new Chart(ctxDonut, {
    type: 'doughnut',
    data: {
      labels: ['<200', '200-499', '≥500'],
      datasets: [{ data: [cheap, mid, expensive], backgroundColor: ['#FF6384','#36A2EB','#FFCE56'] }]
    }
  });

  // Scatter Chart – Price vs Stock
  const ctxScatter = document.getElementById('scatterChart').getContext('2d');
  window.scatterChart = new Chart(ctxScatter, {
    type: 'scatter',
    data: {
      datasets: [{
        label: 'Prix vs Stock',
        data: data.map(p => ({ x: p.stock, y: p.price })),
        backgroundColor: 'rgba(153,102,255,0.6)'
      }]
    },
    options: {
      scales: {
        x: { title: { display: true, text: 'Stock' } },
        y: { title: { display: true, text: 'Prix' } }
      }
    }
  });
}

// Initial chart render
updateCharts(filteredProducts);

// Filter button
document.getElementById('applyFilter').addEventListener('click', () => {
  const limit = parseInt(document.getElementById('stockFilter').value);
  filteredProducts = products.filter(p => p.stock <= limit);
  updateCharts(filteredProducts);
});
