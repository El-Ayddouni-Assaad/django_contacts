// src/components/DeleteModal.jsx
 
export default function DeleteModal({ contact, onConfirm, onCancel, loading }) {
  if (!contact) return null;
 
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <h2>⚠️ Confirmer la suppression</h2>
        <p>
          Voulez-vous vraiment supprimer <strong>{contact.prenom} {contact.nom}</strong> ?
        </p>
        <p className="modal-sub">Cette action est irréversible.</p>
        <div className="modal-actions">
          <button onClick={onCancel} className="btn-secondary" disabled={loading}>
            Annuler
          </button>
          <button onClick={onConfirm} className="btn-danger" disabled={loading}>
            {loading ? 'Suppression...' : '🗑️ Supprimer'}
          </button>
        </div>
      </div>
    </div>
  );
}
 