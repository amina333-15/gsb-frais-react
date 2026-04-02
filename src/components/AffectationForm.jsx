// src/components/AffectationForm.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../services/authService";
import { useNavigate } from "react-router-dom";

function AffectationForm({ visiteur, affectation }) {
  const navigate = useNavigate();

  const [regions, setRegions] = useState([]);
  const [idRegion, setIdRegion] = useState(affectation?.id_region || "");
  const [role, setRole] = useState(affectation?.role_visiteur || "Visiteur");
  const [date, setDate] = useState(
    affectation ? affectation.jjmmaa.replace(/-/g, "") : ""
  );
  const [error, setError] = useState("");

  // Charger les régions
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

    // Convertir jjmmaaaa → yyyy-mm-dd
    const formattedDate =
      `${date.substring(4, 8)}-${date.substring(2, 4)}-${date.substring(0, 2)}`;

    try {
      if (affectation) {
        // MODE MODIFICATION
        await axios.post(
          `${API_URL}visiteur/${visiteur.id_visiteur}/affectation/modifier`,
          {
            id_region: affectation.id_region, // ancienne région
            new_region: idRegion,            // nouvelle région
            jjmmaa: formattedDate,
          }
        );
      } else {
        // MODE AJOUT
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
    } catch (err) {
      setError("Erreur lors de l'enregistrement de l'affectation");
    }
  };

  return (
    <form className="mt-4" onSubmit={handleSubmit}>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="mb-3">
        <label className="form-label">Région</label>
        <select
          className="form-control"
          value={idRegion}
          onChange={(e) => setIdRegion(e.target.value)}
        >
          <option value="">-- Sélectionner une région --</option>
          {regions.map((r) => (
            <option key={r.id_region} value={r.id_region}>
              {r.nom_region}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Date (jjmmaaaa)</label>
        <input
          type="text"
          className="form-control"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          placeholder="01012024"
        />
      </div>

      {!affectation && (
        <div className="mb-3">
          <label className="form-label">Rôle</label>
          <select
            className="form-control"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="Visiteur">Visiteur</option>
            <option value="Délégué">Délégué</option>
          </select>
        </div>
      )}

      <button className="btn btn-success" type="submit">
        {affectation ? "Modifier" : "Ajouter"}
      </button>
    </form>
  );
}

export default AffectationForm;
