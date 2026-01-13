const id = Number(new URLSearchParams(window.location.search).get("id"));
const clients = JSON.parse(localStorage.getItem("clients")) || [];
const client = clients.find(c => c.id === id);

const box = document.getElementById("clientDetails");

if (!client) {
  box.innerHTML = "<p>Client introuvable.</p>";
} else {
  box.innerHTML = `
    <p><strong>ID :</strong> ${client.id}</p>
    <p><strong>Nom :</strong> ${client.nom}</p>
    <p><strong>Email :</strong> ${client.email}</p>
    <p><strong>Téléphone :</strong> ${client.telephone}</p>
    <p><strong>Ville :</strong> ${client.ville}</p>
    <p><strong>Date de création :</strong> ${client.dateCreation}</p>
  `;
}

// PDF Export
document.getElementById("exportPDFBtn").onclick = () => {
  if (!client) return;

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("Fiche Client", 14, 20);

  doc.setFontSize(12);
  doc.text(`ID: ${client.id}`, 14, 35);
  doc.text(`Nom: ${client.nom}`, 14, 45);
  doc.text(`Email: ${client.email}`, 14, 55);
  doc.text(`Téléphone: ${client.telephone}`, 14, 65);
  doc.text(`Ville: ${client.ville}`, 14, 75);
  doc.text(`Créé le: ${client.dateCreation}`, 14, 85);

  doc.save(`client_${client.id}.pdf`);
};
