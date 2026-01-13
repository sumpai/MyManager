const id = Number(new URLSearchParams(window.location.search).get("id"));
const orders = JSON.parse(localStorage.getItem("orders")) || [];
const order = orders.find(o => o.id === id);

const box = document.getElementById("orderDetails");

if (!order) {
  box.innerHTML = "<p>Commande introuvable.</p>";
} else {
  box.innerHTML = `
    <p><strong>ID :</strong> ${order.id}</p>
    <p><strong>Client :</strong> ${order.customer}</p>
    <p><strong>Date :</strong> ${order.date}</p>
    <p><strong>Status :</strong> ${order.status}</p>
    <p><strong>Total :</strong> ${order.total} MAD</p>
  `;
}

document.getElementById("exportPDFBtn").onclick = () => {
  if (!order) return;

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("Bon de Commande", 14, 20);

  doc.setFontSize(12);
  doc.text(`ID: ${order.id}`, 14, 35);
  doc.text(`Client: ${order.customer}`, 14, 45);
  doc.text(`Date: ${order.date}`, 14, 55);
  doc.text(`Status: ${order.status}`, 14, 65);
  doc.text(`Total: ${order.total} MAD`, 14, 75);

  doc.save(`commande_${order.id}.pdf`);
};
