const id = Number(new URLSearchParams(window.location.search).get("id"));
const suppliers = JSON.parse(localStorage.getItem("suppliers")) || [];
const s = suppliers.find(x => x.id === id);

const box = document.getElementById("supplierDetails");

if (!s) {
  box.innerHTML = "<p>Fournisseur introuvable.</p>";
} else {
  box.innerHTML = `
    <p><strong>ID :</strong> ${s.id}</p>
    <p><strong>Nom :</strong> ${s.name}</p>
    <p><strong>Email :</strong> ${s.email}</p>
    <p><strong>Téléphone :</strong> ${s.phone}</p>
    <p><strong>Ville :</strong> ${s.city}</p>
  `;
}
