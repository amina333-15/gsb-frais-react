// src/pages/AffectationAdd.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AffectationForm from "../components/AffectationForm";

function AffectationAdd() {
  const location = useLocation();
  const navigate = useNavigate();

  const visiteur = location.state?.visiteur;

  if (!visiteur) {
    return <p className="container mt-4">Aucun visiteur sélectionné.</p>;
  }

  return (
    <div className="container mt-4">
      <h2>
        Ajouter une affectation pour : {visiteur.prenom_visiteur}{" "}
        {visiteur.nom_visiteur}
      </h2>

      <AffectationForm visiteur={visiteur} />

      <button className="btn btn-secondary mt-3" onClick={() => navigate(-1)}>
        Retour
      </button>
    </div>
  );
}

export default AffectationAdd;
