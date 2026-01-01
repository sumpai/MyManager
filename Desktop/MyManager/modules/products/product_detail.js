// Récupérer ID
const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));

// Récupérer produit
const products = [
  { id: 1, name: "Clavier", price: 250, stock: 15 },
  { id: 2, name: "Souris", price: 120, stock: 40 },
  { id: 3, name: "Écran", price: 1800, stock: 8 },
  { id: 4, name: "Casque", price: 300, stock: 25 },
  { id: 5, name: "Webcam", price: 500, stock: 12 },
  { id: 6, name: "Micro", price: 450, stock: 18 }
];

const product = products.find(p => p.id === id);
const container = document.getElementById("productDetails");

if (product) {
  container.innerHTML = `
    <p><strong>ID :</strong> ${product.id}</p>
    <p><strong>Nom :</strong> ${product.name}</p>
    <p><strong>Prix :</strong> ${product.price} DH</p>
    <p><strong>Stock :</strong> ${product.stock}</p>
  `;
}

// Export PDF simple
document.getElementById("exportPDFBtn").onclick = () => {
  const content = container.innerText;
  const blob = new Blob([content], { type: "application/pdf" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `produit_${product.id}.pdf`;
  link.click();
};
