import React from "react";
import { useNavigate } from "react-router-dom";

function RechercheTable({ visiteurs }) {
  const navigate = useNavigate();

  return (
    <table>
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
          <tr colSpan="5" className="text-center">
            <td>Aucun résultat</td>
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
                  className="btn btn-sm btn-primary"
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
  );
}

export default RechercheTable;
