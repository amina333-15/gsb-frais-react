// src/pages/AffectationEdit.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AffectationForm from "../components/AffectationForm";

function AffectationEdit() {
  const location = useLocation();
  const navigate = useNavigate();

  const visiteur = location.state?.visiteur;
  const affectation = location.state?.affectation;

  if (!visiteur || !affectation) {
    return <p className="container mt-4">Aucune affectation à modifier.</p>;
  }

  return (
    <div className="container mt-4">
      <h2>
        Modifier l’affectation de : {visiteur.prenom_visiteur}{" "}
        {visiteur.nom_visiteur}
      </h2>

      <AffectationForm visiteur={visiteur} affectation={affectation} />

      <button className="btn btn-secondary mt-3" onClick={() => navigate(-1)}>
        Retour
      </button>
    </div>
  );
}

export default AffectationEdit;
