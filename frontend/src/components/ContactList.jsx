// src/components/ContactList.jsx
 
export default function ContactList({ contacts, onEdit, onDelete, loading }) {
  if (loading) {
    return <div className="loading">Chargement des contacts...</div>;
  }
 
  if (contacts.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">📋</span>
        <p>Aucun contact trouvé.</p>
        <p className="empty-sub">Ajoutez votre premier contact ci-dessus !</p>
      </div>
    );
  }
 
  // Obtenir les initiales pour l'avatar
  function getInitials(prenom, nom) {
    return `${prenom[0] || ''}${nom[0] || ''}`.toUpperCase();
  }
 
  // Couleur d'avatar basée sur le nom
  const colors = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#e67e22'];
  function getColor(nom) {
    const index = nom.charCodeAt(0) % colors.length;
    return colors[index];
  }
 
  return (
    <div className="contact-list">
      {contacts.map(contact => (
        <div key={contact.id} className="contact-card">
          <div
            className="contact-avatar"
            style={{ backgroundColor: getColor(contact.nom) }}
          >
            {getInitials(contact.prenom, contact.nom)}
          </div>
 
          <div className="contact-info">
            <h3 className="contact-name">{contact.prenom} {contact.nom}</h3>
            <p className="contact-email">📧 {contact.email}</p>
            {contact.telephone && (
              <p className="contact-phone">📞 {contact.telephone}</p>
            )}
            {contact.adresse && (
              <p className="contact-address">📍 {contact.adresse}</p>
            )}
          </div>
 
          <div className="contact-actions">
            <button
              onClick={() => onEdit(contact)}
              className="btn-edit"
              title="Modifier"
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(contact)}
              className="btn-delete"
              title="Supprimer"
            >
              🗑️
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}