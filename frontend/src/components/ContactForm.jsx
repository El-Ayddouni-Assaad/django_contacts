// src/components/ContactForm.jsx
import { useState, useEffect } from 'react';
 
// Valeurs initiales du formulaire (contact vide)
const emptyForm = {
  prenom: '',
  nom: '',
  email: '',
  telephone: '',
  adresse: '',
};
 
export default function ContactForm({ contact, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
 
  // Si on édite un contact existant, pré-remplir le formulaire
  useEffect(() => {
    if (contact) {
      setForm({
        prenom: contact.prenom || '',
        nom: contact.nom || '',
        email: contact.email || '',
        telephone: contact.telephone || '',
        adresse: contact.adresse || '',
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [contact]);
 
  // Gérer les changements dans les champs
  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // Effacer l'erreur du champ modifié
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  }
 
  // Validation côté client
  function validate() {
    const newErrors = {};
    if (!form.prenom.trim()) newErrors.prenom = 'Le prénom est obligatoire.';
    if (!form.nom.trim()) newErrors.nom = 'Le nom est obligatoire.';
    if (!form.email.trim()) {
      newErrors.email = "L'email est obligatoire.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "L'email n'est pas valide.";
    }
    return newErrors;
  }
 
  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit(form);
  }
 
  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="prenom">Prénom *</label>
          <input
            id="prenom"
            name="prenom"
            type="text"
            value={form.prenom}
            onChange={handleChange}
            className={errors.prenom ? 'error' : ''}
            placeholder="Ex: Youssef"
          />
          {errors.prenom && <span className="error-msg">{errors.prenom}</span>}
        </div>
 
        <div className="form-group">
          <label htmlFor="nom">Nom *</label>
          <input
            id="nom"
            name="nom"
            type="text"
            value={form.nom}
            onChange={handleChange}
            className={errors.nom ? 'error' : ''}
            placeholder="Ex: Alami"
          />
          {errors.nom && <span className="error-msg">{errors.nom}</span>}
        </div>
      </div>
 
      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          className={errors.email ? 'error' : ''}
          placeholder="Ex: youssef@email.com"
        />
        {errors.email && <span className="error-msg">{errors.email}</span>}
      </div>
 
      <div className="form-group">
        <label htmlFor="telephone">Téléphone</label>
        <input
          id="telephone"
          name="telephone"
          type="tel"
          value={form.telephone}
          onChange={handleChange}
          placeholder="Ex: +212 6 00 00 00 00"
        />
      </div>
 
      <div className="form-group">
        <label htmlFor="adresse">Adresse</label>
        <textarea
          id="adresse"
          name="adresse"
          value={form.adresse}
          onChange={handleChange}
          rows={3}
          placeholder="Ex: 12 Rue de Fès, Maroc"
        />
      </div>
 
      <div className="form-actions">
        <button type="button" onClick={onCancel} className="btn-secondary" disabled={loading}>
          Annuler
        </button>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Enregistrement...' : contact ? '✏️ Modifier' : '➕ Ajouter'}
        </button>
      </div>
    </form>
  );
}