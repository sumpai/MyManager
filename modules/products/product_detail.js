const id = Number(new URLSearchParams(window.location.search).get("id"));
const products = JSON.parse(localStorage.getItem("products")) || [];
const product = products.find(p => p.id === id);

const container = document.getElementById("productDetails");

if (!product) {
  container.innerHTML = "<p>Produit introuvable.</p>";
} else {
  container.innerHTML = `
    <p><strong>ID :</strong> ${product.id}</p>
    <p><strong>Nom :</strong> ${product.name}</p>
    <p><strong>Prix :</strong> ${product.price} DH</p>
    <p><strong>Stock :</strong> ${product.stock}</p>
  `;
}
document.getElementById("exportPDFBtn").onclick = () => {
  if (!product) return;

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("Fiche Produit", 14, 20);

  doc.setFontSize(12);
  doc.text(`ID: ${product.id}`, 14, 35);
  doc.text(`Nom: ${product.name}`, 14, 45);
  doc.text(`Prix: ${product.price} DH`, 14, 55);
  doc.text(`Stock: ${product.stock}`, 14, 65);

  doc.save(`produit_${product.id}.pdf`);
};
