import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/FraisForm.css";

function FraisForm({ frais = null, onSubmit, loading, error }) {
  const [idFrais, setIdFrais] = useState(null);
  const [anneeMois, setAnneeMois] = useState("");
  const [nbJustificatifs, setNbJustificatifs] = useState("");
  const [montant, setMontant] = useState("");

  useEffect(() => {
    if (frais) {
      setIdFrais(frais.id_frais);
      setMontant(frais.montantvalide || "");
      setAnneeMois(frais.anneemois || "");
      setNbJustificatifs(frais.nbjustificatifs?.toString() || "");
    }
  }, [frais]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ idFrais, anneeMois, nbJustificatifs, montant });
  };

  return (
    <div className="frais-form-container">
      <h2>{frais ? "Modifier le frais" : "Saisir un frais"}</h2>
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="frais-form">
        <div className="form-group">
          <label>Année-Mois :</label>
          <input
            type="text"
            value={anneeMois}
            onChange={(e) => setAnneeMois(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Nombre de justificatifs :</label>
          <input
            type="number"
            value={nbJustificatifs}
            onChange={(e) => setNbJustificatifs(e.target.value)}
            required
          />
        </div>

        {frais && (
          <div className="form-group">
            <label>Montant validé (€) :</label>
            <input
              type="number"
              step="0.01"
              value={montant}
              onChange={(e) => setMontant(e.target.value)}
              required
            />
          </div>
        )}

        {frais && (
          <div className="form-group">
            <Link
              className="frais-hors-forfait-link"
              to={`/frais/${idFrais}/hors-forfait`}
            >
              Frais hors forfait
            </Link>
          </div>
        )}

        <button type="submit" disabled={loading}>
          {loading
            ? "Enregistrement..."
            : frais
            ? "Mettre à jour"
            : "Ajouter"}
        </button>
      </form>
    </div>
  );
}

export default FraisForm;
