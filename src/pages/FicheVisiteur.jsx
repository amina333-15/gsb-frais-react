import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../services/authService";
import FicheVisiteurTable from "../components/FicheVisiteurTable";

function FicheVisiteur() {
  const location = useLocation();
  const navigate = useNavigate();

  const visiteur = location.state?.visiteur;

  const [affectations, setAffectations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!visiteur) return;

    const loadData = async () => {
      try {
        // Charger une région valide
        const resRegions = await axios.get(`${API_URL}regions`);
        const firstRegion = resRegions.data[0].id_region;

        // Charger toutes les affectations
const resAffect = await axios.get(`${API_URL}visiteur/${visiteur.id_visiteur}/affectations`);

        // Charger tous les visiteurs
        const resVisiteurs = await axios.post(`${API_URL}rechercherVisiteur`, {
          recherche: ""
        });

        // Filtrer les affectations du visiteur
        const affectationsVisiteur = resAffect.data.filter(
          (a) => a.id_visiteur === visiteur.id_visiteur
        );

        // Fusionner avec les infos du visiteur
        const finalData = affectationsVisiteur.map((a) => {
          const info = resVisiteurs.data.find(
            (v) => v.id_visiteur === visiteur.id_visiteur
          );
          return {
            ...a,
            lib_secteur: info?.lib_secteur || "—"
          };
        });

        setAffectations(finalData);
        setLoading(false);
      } catch (error) {
        console.error("Erreur chargement affectations :", error);
        setLoading(false);
      }
    };

    loadData();
  }, [visiteur]); // ← ICI tout est bien fermé

  if (!visiteur) return <p>Aucun visiteur sélectionné.</p>;

  return (
    <div className="container mt-4">
      <h1>
        Fiche du visiteur : {visiteur.prenom_visiteur} {visiteur.nom_visiteur}
      </h1>

      <div className="mb-3">
        <button
          className="btn btn-success me-2"
          onClick={() => navigate("/affectation", { state: { visiteur } })}
        >
          Ajouter
        </button>

        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          Retour
        </button>
      </div>

      {loading ? (
        <p>Chargement...</p>
      ) : (
        <FicheVisiteurTable affectations={affectations} visiteur={visiteur} />
      )}
    </div>
  );
}

export default FicheVisiteur;
