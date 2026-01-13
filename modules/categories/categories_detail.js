const id = Number(new URLSearchParams(window.location.search).get("id"));
const categories = JSON.parse(localStorage.getItem("categories")) || [];
const cat = categories.find(c => c.id === id);

const box = document.getElementById("categoryDetails");

if (!cat) {
  box.innerHTML = "<p>Catégorie introuvable.</p>";
} else {
  box.innerHTML = `
    <p><strong>ID :</strong> ${cat.id}</p>
    <p><strong>Nom :</strong> ${cat.name}</p>
    <p><strong>Description :</strong> ${cat.description}</p>
  `;
}
