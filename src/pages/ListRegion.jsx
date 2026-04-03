import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../services/authService";
import ListRegionTable from "../components/ListRegionTable";
import "../styles/FraisTable.css";



function ListRegion() {
  const [regions, setRegions] = useState([]);
  const [idRegion, setIdRegion] = useState("");
  const [visiteurs, setVisiteurs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    axios
      .get(`${API_URL}regions`)
      .then((res) => setRegions(res.data))
      .catch(() => setErreur("Impossible de charger les régions"));
  }, []);

  // Charger les visiteurs d'une région
  const rechercher = async () => {
    setErreur("");
    setLoading(true);

    try {
      const res = await axios.get(`${API_URL}region/${idRegion}/visiteurs`);
      setVisiteurs(res.data);
    } catch {
      setErreur("Aucun visiteur trouvé pour cette région");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">

      <h1>Visiteurs par région</h1>

      {/* Sélection de la région */}
      <div className="frais-table-container">
        <label>Choisir une région : </label>
        <select
          className="form-control"
          value={idRegion}
          onChange={(e) => setIdRegion(e.target.value)}
        >
          <option value="" className="search-container">-- Sélectionner une région --</option>
          {regions.map((r) => (
            <option key={r.id_region} value={r.id_region}>
              {r.nom_region}
            </option>
          ))}
        </select>
      </div>

      <button className="btn btn-success" onClick={rechercher}>
        Rechercher
      </button>

      {/* Erreur */}
      {erreur && <div className="alert alert-danger mt-3">{erreur}</div>}

      {/* Loading */}
      {loading && <p className="mt-3"><b>Chargement...</b></p>}

      {/* Tableau */}
      {visiteurs.length > 0 && (
        <ListRegionTable visiteurs={visiteurs} />
      )}

    </div>
  );
}

export default ListRegion;
