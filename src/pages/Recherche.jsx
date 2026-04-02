import React, { useState, useEffect } from "react";
import axios from "axios";
import { API_URL } from "../services/authService";
import RechercheTable from "../components/RechercheTable";

function Recherche() {
  const [recherche, setRecherche] = useState("");
  const [visiteurs, setVisiteurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState("");

  // Charger tous les visiteurs (comme ton apiSearch actuel)
  useEffect(() => {
    const fetchVisiteurs = async () => {
      try {
        const res = await axios.post(`${API_URL}rechercherVisiteur`, {
          recherche: "" // renvoie tout
        });
        setVisiteurs(res.data);
      } catch (err) {
        setErreur("Impossible de charger les visiteurs");
      } finally {
        setLoading(false);
      }
    };

    fetchVisiteurs();
  }, []);

  // Filtrage côté React (comme ton FraisTable)
  const visiteursFiltres = visiteurs.filter((v) => {
    const term = recherche.toLowerCase();

    return (
      v.nom_visiteur.toLowerCase().includes(term) ||
      v.prenom_visiteur.toLowerCase().includes(term) ||
      (v.nom_laboratoire && v.nom_laboratoire.toLowerCase().includes(term)) ||
      (v.lib_secteur && v.lib_secteur.toLowerCase().includes(term))
    );
  });

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h1>Recherche visiteur</h1>

      {/* Champ de recherche */}
      <div>
        <label className="form-label">Nom, secteur ou laboratoire</label>
        <input
          type="text"
          className="form-control"
          placeholder="Tapez un nom, un secteur ou un labo"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      {erreur && <div className="alert alert-danger">{erreur}</div>}

      {/* Tableau filtré */}
      <RechercheTable visiteurs={visiteursFiltres} />
    </div>
  );
}

export default Recherche;
