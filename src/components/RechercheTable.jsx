import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/FraisTable.css";

function RechercheTable({ visiteurs }) {
  const navigate = useNavigate();

  return (
    <div className="frais-table-container">
      <table className="frais-table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Laboratoire</th>
            <th>Secteur</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {visiteurs.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", padding: "15px" }}>
                Aucun résultat
              </td>
            </tr>
          ) : (
            visiteurs.map((v) => (
              <tr key={v.id_visiteur}>
                <td>{v.nom_visiteur}</td>
                <td>{v.prenom_visiteur}</td>
                <td>{v.nom_laboratoire}</td>
                <td>{v.lib_secteur}</td>

                <td>
                  <button
                    className="edit-button"
                    onClick={() =>
                      navigate("/FicheVisiteur", { state: { visiteur: v } })
                    }
                  >
                    Voir affectations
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

export default RechercheTable;
