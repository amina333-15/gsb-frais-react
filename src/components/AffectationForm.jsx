// src/components/AffectationForm.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../services/authService";
import { useNavigate } from "react-router-dom";
import "../styles/FraisForm.css";   // ← ICI

function AffectationForm({ visiteur, affectation }) {
  const navigate = useNavigate();

  const [regions, setRegions] = useState([]);
  const [idRegion, setIdRegion] = useState(affectation?.id_region || "");
  const [role, setRole] = useState(affectation?.role_visiteur || "Visiteur");
  const [date, setDate] = useState(
    affectation ? affectation.jjmmaa.replace(/-/g, "") : ""
  );
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API_URL}regions`)
      .then((res) => setRegions(res.data))
      .catch(() => setError("Impossible de charger les régions"));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!idRegion || !date) {
      setError("Tous les champs sont obligatoires");
      return;
    }

    const formattedDate =
      `${date.substring(4, 8)}-${date.substring(2, 4)}-${date.substring(0, 2)}`;

    try {
      if (affectation) {
        await axios.post(
          `${API_URL}visiteur/${visiteur.id_visiteur}/affectation/modifier`,
          {
            id_region: affectation.id_region,
            new_region: idRegion,
            jjmmaa: formattedDate,
          }
        );
      } else {
        await axios.post(
          `${API_URL}visiteur/${visiteur.id_visiteur}/affecter`,
          {
            id_region: idRegion,
            jjmmaa: formattedDate,
            role_visiteur: role,
          }
        );
      }

      navigate("/ficheVisiteur", { state: { visiteur } });
    } catch {
      setError("Erreur lors de l'enregistrement de l'affectation");
    }
  };

  return (
    <div className="frais-form-container">
      {error && <div className="error-message">{error}</div>}

      <form className="frais-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Région</label>
          <select value={idRegion} onChange={(e) => setIdRegion(e.target.value)}>
            <option value="">-- Sélectionner une région --</option>
            {regions.map((r) => (
              <option key={r.id_region} value={r.id_region}>
                {r.nom_region}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Date (jjmmaaaa)</label>
          <input
            type="text"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            placeholder="01012024"
          />
        </div>

        {!affectation && (
          <div className="form-group">
            <label>Rôle</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="Visiteur">Visiteur</option>
              <option value="Délégué">Délégué</option>
            </select>
          </div>
        )}

        <button className="edit-button" type="submit">
          {affectation ? "Modifier" : "Ajouter"}
        </button>
      </form>
    </div>
  );
}

export default AffectationForm;
