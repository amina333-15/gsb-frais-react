import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/FraisTable.css";

function ListRegionTable({ visiteurs }) {
const navigate = useNavigate();

  return (
    <div className="frais-table-container">
      <table className="frais-table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Adresse</th>
            <th>CP</th>
            <th>Ville</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {visiteurs.map((v) => (
            <tr key={v.id_visiteur}>
              <td>{v.nom_visiteur}</td>
              <td>{v.prenom_visiteur}</td>
              <td>{v.adresse_visiteur}</td>
              <td>{v.cp_visiteur}</td>
              <td>{v.ville_visiteur}</td>
              <td>
              <button
                    className="edit-button"
                    onClick={() =>
                      navigate("/FicheVisiteur", { state: { visiteur: v } })
                    }
                  >
                    Voir affectations
            </button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListRegionTable;
