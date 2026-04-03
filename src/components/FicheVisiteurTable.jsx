import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../services/authService";
import "../styles/FraisTable.css";

function FicheVisiteurTable({ affectations, visiteur }) {
  const navigate = useNavigate();

  const supprimer = async (idRegion) => {
    if (!window.confirm("Supprimer cette affectation ?")) return;

    try {
      await axios.delete(
        `${API_URL}visiteur/${visiteur.id_visiteur}/affectation/supprimer`,
        { data: { id_region: idRegion } }
      );

      window.location.reload();
    } catch {
      alert("Erreur lors de la suppression");
    }
  };

  return (
    <div className="frais-table-container">
      <h2>Affectations du visiteur</h2>

      <table className="frais-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Région</th>
            <th>Secteur</th>
            <th>Rôle</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {affectations.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", padding: "15px" }}>
                Aucune affectation
              </td>
            </tr>
          ) : (
            affectations.map((a, index) => (
              <tr key={index}>
                <td>{a.jjmmaa}</td>
                <td>{a.nom_region}</td>
                <td>{a.lib_secteur}</td>
                <td>{a.role_visiteur}</td>

                <td>
                  <button
                    className="edit-button"
                    onClick={() =>
                      navigate("/affectation/modifier", {
                        state: { visiteur, affectation: a },
                      })
                    }
                  >
                    Modifier
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => supprimer(a.id_region)}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default FicheVisiteurTable;
