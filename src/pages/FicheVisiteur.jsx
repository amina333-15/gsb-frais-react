import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../services/authService";
import FicheVisiteurTable from "../components/FicheVisiteurTable";
import "../styles/FraisTable.css";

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
        const resAffect = await axios.get(
          `${API_URL}visiteur/${visiteur.id_visiteur}/affectations`
        );

        const resVisiteurs = await axios.post(`${API_URL}rechercherVisiteur`, {
          recherche: ""
        });

        const affectationsVisiteur = resAffect.data.filter(
          (a) => a.id_visiteur === visiteur.id_visiteur
        );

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
      } catch (error) {
        console.error("Erreur chargement affectations :", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [visiteur]);

  if (!visiteur) return <p>Aucun visiteur sélectionné.</p>;

  return (
    <div className="frais-table-container">
      <h1>
        Fiche du visiteur : {visiteur.prenom_visiteur} {visiteur.nom_visiteur}
      </h1>

      <div style={{ marginBottom: "15px" }}>
        <button
          className="edit-button"
          onClick={() => navigate("/affectation", { state: { visiteur } })}
        >
          Ajouter une affectation
        </button>

        <button
          className="delete-button"
          style={{ marginLeft: "10px" }}
          onClick={() => navigate(-1)}
        >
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
