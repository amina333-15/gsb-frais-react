import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AffectationForm from "../components/AffectationForm";
import "../styles/FraisForm.css";

function AffectationEdit() {
  const location = useLocation();
  const navigate = useNavigate();

  const visiteur = location.state?.visiteur;
  const affectation = location.state?.affectation;

  if (!visiteur || !affectation) {
    return <p className="frais-form-container">Aucune affectation à modifier.</p>;
  }

  return (
    <div className="frais-form-container">
      <h2>
        Modifier l’affectation de : {visiteur.prenom_visiteur}{" "}
        {visiteur.nom_visiteur}
      </h2>

      <AffectationForm visiteur={visiteur} affectation={affectation} />

      <button className="delete-button" onClick={() => navigate(-1)}>
        Retour
      </button>
    </div>
  );
}

export default AffectationEdit;
