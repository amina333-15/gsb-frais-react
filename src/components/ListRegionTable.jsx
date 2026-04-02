import React from "react";
import { useNavigate } from "react-router-dom";

function ListRegionTable({ visiteurs }) {
  const navigate = useNavigate();

  return (
    <table className="table table-striped mt-4">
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
            <td colSpan="5" className="text-center">Aucun visiteur</td>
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

export default ListRegionTable;
