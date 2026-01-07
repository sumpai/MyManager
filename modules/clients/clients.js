let clients = JSON.parse(localStorage.getItem("clients")) || [];

const table = document.getElementById("clientTable");
const form = document.getElementById("clientForm");

function render(data = clients) {
  table.innerHTML = "";
  data.forEach((c, index) => {
    table.innerHTML += `
      <tr>
        <td>${c.nom}</td>
        <td>${c.email}</td>
        <td>${c.ville}</td>
        <td>
          <a href="client_detail.html?id=${c.id}">Voir</a>
          <button onclick="deleteClient(${index})">Supprimer</button>
        </td>
      </tr>
    `;
  });
}

form.addEventListener("submit", e => {
  e.preventDefault();
  clients.push({
    id: Date.now(),
    nom: nom.value,
    email: email.value,
    telephone: telephone.value,
    ville: ville.value,
    dateCreation: new Date().toLocaleDateString()
  });
  localStorage.setItem("clients", JSON.stringify(clients));
  form.reset();
  render();
});

function deleteClient(index) {
  if (confirm("Supprimer ce client ?")) {
    clients.splice(index, 1);
    localStorage.setItem("clients", JSON.stringify(clients));
    render();
  }
}

document.getElementById("search").addEventListener("input", e => {
  render(clients.filter(c => c.nom.toLowerCase().includes(e.target.value.toLowerCase())));
});

render();
