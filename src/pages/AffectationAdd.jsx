import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AffectationForm from "../components/AffectationForm";
import "../styles/FraisForm.css";   // ← ICI

function AffectationAdd() {
  const location = useLocation();
  const navigate = useNavigate();

  const visiteur = location.state?.visiteur;

  if (!visiteur) {
    return <p className="frais-form-container">Aucun visiteur sélectionné.</p>;
  }

  return (
    <div className="frais-form-container">
      <h2>
        Ajouter une affectation pour : {visiteur.prenom_visiteur}{" "}
        {visiteur.nom_visiteur}
      </h2>

      <AffectationForm visiteur={visiteur} />

      <button className="delete-button" onClick={() => navigate(-1)}>
        Retour
      </button>
    </div>
  );
}

export default AffectationAdd;
