import React from "react";
import { useLocation } from "react-router-dom";

function Resultat() {
  const location = useLocation();
  const resultats = location.state?.resultats || [];

  return (
    <div>
      <h2>Résultats de la recherche</h2>

      {resultats.length === 0 ? (
        <p>Aucun visiteur trouvé.</p>
      ) : (
        <ul className="list-group mt-3">
          {resultats.map((v) => (
            <li key={v.id_visiteur} className="list-group-item">
              {v.nom_visiteur} {v.prenom_visiteur}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Resultat;
