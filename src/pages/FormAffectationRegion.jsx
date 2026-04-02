import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../services/authService";

function FormAffectationRegion() {
  const location = useLocation();
  const visiteur = location.state?.visiteur;

  const [regions, setRegions] = useState([]);
  const [secteurs, setSecteurs] = useState([]);

  const [idRegion, setIdRegion] = useState("");
  const [idSecteur, setIdSecteur] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get(`${API_URL}regions`).then((res) => setRegions(res.data));
    axios.get(`${API_URL}secteurs`).then((res) => setSecteurs(res.data));
  }, []);

  const enregistrer = async () => {
    try {
      await axios.put(`${API_URL}visiteur/${visiteur.id_visiteur}/affectation`, {
        id_region: idRegion,
        id_secteur: idSecteur,
      });
      setMessage("Affectation mise à jour avec succès");
    } catch {
      setMessage("Erreur lors de la mise à jour");
    }
  };

  const supprimer = async () => {
    try {
      await axios.delete(`${API_URL}visiteur/${visiteur.id_visiteur}/affectation`);
      setMessage("Affectation supprimée");
    } catch {
      setMessage("Impossible de supprimer l'affectation");
    }
  };

  if (!visiteur) {
    return <p className="container mt-4">Aucun visiteur sélectionné.</p>;
  }

  return (
    <div className="container mt-4">
      <h2>Affectation de {visiteur.nom_visiteur} {visiteur.prenom_visiteur}</h2>

      <div className="mb-3">
        <label className="form-label">Région</label>
        <select
          className="form-control"
          value={idRegion}
          onChange={(e) => setIdRegion(e.target.value)}
        >
          <option value="">-- Choisir une région --</option>
          {regions.map((r) => (
            <option key={r.id_region} value={r.id_region}>
              {r.nom_region}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Secteur</label>
        <select
          className="form-control"
          value={idSecteur}
          onChange={(e) => setIdSecteur(e.target.value)}
        >
          <option value="">-- Choisir un secteur --</option>
          {secteurs.map((s) => (
            <option key={s.id_secteur} value={s.id_secteur}>
              {s.lib_secteur}
            </option>
          ))}
        </select>
      </div>

      <button className="btn btn-primary me-2" onClick={enregistrer}>
        Enregistrer
      </button>

      <button className="btn btn-danger" onClick={supprimer}>
        Supprimer l'affectation
      </button>

      {message && <div className="alert alert-info mt-3">{message}</div>}
    </div>
  );
}

export default FormAffectationRegion;
