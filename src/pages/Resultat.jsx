import React from "react";
import { useLocation } from "react-router-dom";
import "../styles/FraisTable.css";

function Resultat() {
  const location = useLocation();
  const resultats = location.state?.resultats || [];

  return (
    <div className="frais-table-container">
      <h2>Résultats de la recherche</h2>

      {resultats.length === 0 ? (
        <p>Aucun visiteur trouvé.</p>
      ) : (
        <table className="frais-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prénom</th>
            </tr>
          </thead>

          <tbody>
            {resultats.map((v) => (
              <tr key={v.id_visiteur}>
                <td>{v.nom_visiteur}</td>
                <td>{v.prenom_visiteur}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Resultat;
