// src/services/api.js
// Ce fichier centralise toutes les communications avec l'API Django
 
const BASE_URL = 'http://localhost:8000/api';
 
// Fonction utilitaire pour les requêtes fetch
async function request(url, options = {}) {
  const response = await fetch(`${BASE_URL}${url}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });
 
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw { status: response.status, data: error };
  }
 
  // DELETE retourne parfois un body, parfois non
  if (response.status === 204) return null;
  return response.json();
}
 
const contactsAPI = {
  // GET /api/contacts/ - Récupérer tous les contacts (avec recherche optionnelle)
  getAll: (search = '') => {
    const params = search ? `?search=${encodeURIComponent(search)}` : '';
    return request(`/contacts/${params}`);
  },
 
  // GET /api/contacts/{id}/ - Récupérer un contact
  getById: (id) => request(`/contacts/${id}/`),
 
  // POST /api/contacts/ - Créer un contact
  create: (data) => request('/contacts/', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
 
  // PUT /api/contacts/{id}/ - Modifier un contact
  update: (id, data) => request(`/contacts/${id}/`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
 
  // DELETE /api/contacts/{id}/ - Supprimer un contact
  delete: (id) => request(`/contacts/${id}/`, {
    method: 'DELETE',
  }),
};
 
export default contactsAPI;