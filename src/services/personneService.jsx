const API_URL = "http://localhost:3000/api/personnes";

export const personneService = {
  // Fonction pour récupérer toutes les personnes
  getAll: async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Erreur réseau");
      return await response.json();
    } catch (error) {
      console.error("Erreur service personneService:", error);
      throw error;
    }
  },

  // Tu pourras ajouter d'autres fonctions ici plus tard (create, delete, etc.)
  // getById: async (id) => { ... }
};