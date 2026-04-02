import React from "react";
import { useNavigate } from "react-router-dom";

function Top10LaboratoireTable({ labos }) {
  return (
    <table className="table table-striped mt-4">
      <thead>
        <tr>
          <th>#</th>
          <th>Laboratoire</th>
          <th>Total activités</th>
        </tr>
      </thead>

      <tbody>
        {labos.map((l, index) => (
          <tr key={index}>
            <td>{index + 1}</td>
            <td>{l.nom_laboratoire}</td>
            <td>{l.total_activites}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Top10LaboratoireTable;
