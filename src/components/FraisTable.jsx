import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/FraisTable.css";

function FraisTable({
  fraisList,
  onDelete,
  searchTerm,
  setSearchTerm,
  filterNonNull,
  setFilterNonNull,
  minMontant,
  setMinMontant,
}) {
  const navigate = useNavigate();

  // Logique de filtrage (utilise les props reçues)
  const filteredFrais = fraisList
    .filter(
      (f) =>
        minMontant === "" ||
        (f.montantvalide !== null &&
          f.montantvalide > parseFloat(minMontant))
    )
    .filter((frais) => !filterNonNull || frais.montantvalide !== null)
    .filter(
      (frais) =>
        frais.anneemois.includes(searchTerm) ||
        frais.id_visiteur.toString().includes(searchTerm)
    );

  return (
    <div className="frais-table-container">
      <h2>Liste des Frais</h2>

      {/* Case à cocher */}
      <div className="filter-container">
        <label>
          <input
            type="checkbox"
            checked={filterNonNull}
            onChange={(e) => setFilterNonNull(e.target.checked)}
          />
          Afficher seulement les frais avec un montant validé
        </label>
      </div>

      {/* Champ de recherche */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Rechercher par année-mois, ID visiteur ou montant..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Filtre par montant minimum */}
      <div className="amount-filter">
        <label>
          Montant minimum validé (€) :
          <input
            type="number"
            value={minMontant}
            onChange={(e) => setMinMontant(e.target.value)}
          />
        </label>
      </div>

      {/* Tableau */}
      <table className="frais-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>ID État</th>
            <th>Année-Mois</th>
            <th>ID Visiteur</th>
            <th>Nombre de justificatifs</th>
            <th>Date de modification</th>
            <th>Montant saisi (€)</th>
            <th>Montant validé (€)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredFrais.map((frais) => (
            <tr key={frais.id_frais}>
              <td>{frais.id_frais}</td>
              <td>{frais.id_etat}</td>
              <td>{frais.anneemois}</td>
              <td>{frais.id_visiteur}</td>
              <td>{frais.nbjustificatifs}</td>
              <td>{frais.datemodification}</td>
              <td>
                {frais.montantsaisi !== null ? frais.montantsaisi : ""}€
              </td>
              <td>
                {frais.montantvalide !== null ? frais.montantvalide : ""}€
              </td>
              <td>
                <button
                  onClick={() =>
                    navigate(`/frais/modifier/${frais.id_frais}`)
                  }
                  className="edit-button"
                >
                  Modifier
                </button>
                <button
                  onClick={() => onDelete(frais.id_frais)}
                  className="delete-button"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FraisTable;
