import React from "react";
import "../styles/FraisTable.css"; // tu réutilises le même CSS

function Top10LaboratoireTable({ labos }) {
  return (
    <div className="frais-table-container">
      <h2></h2>

      <table className="frais-table">
        <thead>
          <tr>
            <th className="text-center">n°</th>
            <th>Laboratoire</th>
            <th>Total activités</th>
          </tr>
        </thead>

        <tbody>
          {labos.map((l, index) => (
            <tr key={l.nom_laboratoire}>
              <td className="text-center">{index + 1}</td>
              <td>{l.nom_laboratoire}</td>
              <td>{l.total_activites}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Top10LaboratoireTable;
