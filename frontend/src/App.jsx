// src/App.jsx
import { useState, useEffect, useCallback } from 'react';
import contactsAPI from './services/api';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import DeleteModal from './components/DeleteModal';
import './App.css';
 
export default function App() {
  // === ÉTAT DE L'APPLICATION ===
  const [contacts, setContacts] = useState([]);          // Liste des contacts
  const [search, setSearch] = useState('');              // Recherche
  const [editingContact, setEditingContact] = useState(null);  // Contact en cours d'édition
  const [deletingContact, setDeletingContact] = useState(null); // Contact à supprimer
  const [showForm, setShowForm] = useState(false);       // Afficher/cacher le formulaire
  const [loading, setLoading] = useState(false);         // Chargement liste
  const [formLoading, setFormLoading] = useState(false); // Chargement formulaire
  const [notification, setNotification] = useState(null); // Message de succès/erreur
 
  // === CHARGEMENT DES CONTACTS ===
  const loadContacts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await contactsAPI.getAll(search);
      // Django REST Framework renvoie { results: [...] } avec pagination
      setContacts(data.results || data);
    } catch (err) {
      showNotification('Erreur lors du chargement des contacts.', 'error');
    } finally {
      setLoading(false);
    }
  }, [search]);
 
  // Recharger quand la recherche change
  useEffect(() => {
    const timer = setTimeout(loadContacts, 300); // Debounce 300ms
    return () => clearTimeout(timer);
  }, [loadContacts]);
 
  // === NOTIFICATIONS ===
  function showNotification(message, type = 'success') {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3500);
  }
 
  // === CRÉER UN CONTACT ===
  async function handleCreate(formData) {
    setFormLoading(true);
    try {
      await contactsAPI.create(formData);
      showNotification('Contact ajouté avec succès ! ✅');
      setShowForm(false);
      loadContacts();
    } catch (err) {
      // Afficher les erreurs de validation Django
      const errors = err.data;
      if (errors?.email) {
        showNotification(`Email: ${errors.email[0]}`, 'error');
      } else {
        showNotification("Erreur lors de l'ajout du contact.", 'error');
      }
    } finally {
      setFormLoading(false);
    }
  }
 
  // === MODIFIER UN CONTACT ===
  async function handleUpdate(formData) {
    setFormLoading(true);
    try {
      await contactsAPI.update(editingContact.id, formData);
      showNotification('Contact modifié avec succès ! ✅');
      setEditingContact(null);
      setShowForm(false);
      loadContacts();
    } catch (err) {
      showNotification('Erreur lors de la modification.', 'error');
    } finally {
      setFormLoading(false);
    }
  }
 
  // === SUPPRIMER UN CONTACT ===
  async function handleDelete() {
    setFormLoading(true);
    try {
      await contactsAPI.delete(deletingContact.id);
      showNotification('Contact supprimé. 🗑️');
      setDeletingContact(null);
      loadContacts();
    } catch (err) {
      showNotification('Erreur lors de la suppression.', 'error');
    } finally {
      setFormLoading(false);
    }
  }
 
  // === OUVRIR LE FORMULAIRE POUR ÉDITION ===
  function handleEdit(contact) {
    setEditingContact(contact);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
 
  // === ANNULER LE FORMULAIRE ===
  function handleCancel() {
    setShowForm(false);
    setEditingContact(null);
  }
 
  // === RENDU ===
  return (
    <div className="app">
      {/* NOTIFICATION */}
      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}
 
      {/* HEADER */}
      <header className="app-header">
        <div className="header-content">
          <h1>📒 Gestionnaire de Contacts</h1>
          <p className="header-sub">Application Django + React — Pratique CRUD</p>
        </div>
        <button
          className="btn-primary btn-new"
          onClick={() => {
            setEditingContact(null);
            setShowForm(!showForm);
          }}
        >
          {showForm ? '✕ Fermer' : '➕ Nouveau contact'}
        </button>
      </header>
 
      <main className="app-main">
        {/* FORMULAIRE (visible si showForm=true) */}
        {showForm && (
          <section className="form-section">
            <h2>{editingContact ? '✏️ Modifier le contact' : '➕ Nouveau contact'}</h2>
            <ContactForm
              contact={editingContact}
              onSubmit={editingContact ? handleUpdate : handleCreate}
              onCancel={handleCancel}
              loading={formLoading}
            />
          </section>
        )}
 
        {/* BARRE DE RECHERCHE */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍 Rechercher par nom, prénom ou email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
          {search && (
            <button onClick={() => setSearch('')} className="btn-clear">✕</button>
          )}
        </div>
 
        {/* COMPTEUR */}
        <div className="contacts-header">
          <span className="contacts-count">
            {contacts.length} contact{contacts.length !== 1 ? 's' : ''}
            {search && ` pour "${search}"`}
          </span>
        </div>
 
        {/* LISTE DES CONTACTS */}
        <ContactList
          contacts={contacts}
          onEdit={handleEdit}
          onDelete={setDeletingContact}
          loading={loading}
        />
      </main>
 
      {/* MODAL DE SUPPRESSION */}
      <DeleteModal
        contact={deletingContact}
        onConfirm={handleDelete}
        onCancel={() => setDeletingContact(null)}
        loading={formLoading}
      />
    </div>
  );
}
 