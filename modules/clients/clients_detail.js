const id = new URLSearchParams(window.location.search).get("id");
const client = JSON.parse(localStorage.getItem("clients"))
  .find(c => c.id == id);

document.getElementById("details").innerHTML = `
  <p>Nom: ${client.nom}</p>
  <p>Email: ${client.email}</p>
  <p>Téléphone: ${client.telephone}</p>
  <p>Ville: ${client.ville}</p>
  <p>Créé le: ${client.dateCreation}</p>
`;
