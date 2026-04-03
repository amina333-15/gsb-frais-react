import React, { useState, useEffect } from "react";
import axios from "axios";
import { API_URL } from "../services/authService";
import RechercheTable from "../components/RechercheTable";
import "../styles/FraisTable.css";

function Recherche() {
  const [recherche, setRecherche] = useState("");
  const [visiteurs, setVisiteurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    const fetchVisiteurs = async () => {
      try {
        const res = await axios.post(`${API_URL}rechercherVisiteur`, {
          recherche: ""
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
    <div className="frais-table-container">
      <h1>Recherche visiteur</h1>

      <div className="search-container">
        <label>Nom, secteur ou laboratoire</label>
        <input
          type="text"
          placeholder="Tapez un nom, un secteur ou un labo"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      {erreur && <div className="alert alert-danger">{erreur}</div>}

      <RechercheTable visiteurs={visiteursFiltres} />
    </div>
  );
}

export default Recherche;
