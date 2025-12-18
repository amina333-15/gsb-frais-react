import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { API_URL } from "../services/authService";
import FraisTable from "../components/FraisTable";

function Dashboard() {
  const { user, token } = useAuth();

  const [fraisList, setFraisList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // États pour les filtres
  const [searchTerm, setSearchTerm] = useState("");
  const [filterNonNull, setFilterNonNull] = useState(true);
  const [minMontant, setMinMontant] = useState("");

  // Récupération des frais
  useEffect(() => {
    const fetchFrais = async () => {
      try {
        const response = await axios.get(`${API_URL}frais/liste/${user.id_visiteur}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFraisList(response.data);
      } catch (err) {
        setError("Erreur lors de la récupération des frais : " + (err.response?.data?.message || err.message));
      } finally {
        setLoading(false);
      }
    };
    fetchFrais();
  }, [user, token]);

  // Suppression
  const handleDelete = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce frais ?")) return;

    try {
      await axios.delete(`${API_URL}frais/suppr`, {
        data: { id_frais: id },
        headers: { Authorization: `Bearer ${token}` },
      });

      setFraisList(fraisList.filter((frais) => frais.id_frais !== id));
    } catch (err) {
      setError("Erreur lors de la suppression : " + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return <div><b>Chargement des frais...</b></div>;

  return (
    <div>
      <h1>Tableau de bord</h1>
      <p>Bienvenue <b>{user.login}</b> !</p>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <FraisTable
        fraisList={fraisList}
        onDelete={handleDelete}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterNonNull={filterNonNull}
        setFilterNonNull={setFilterNonNull}
        minMontant={minMontant}
        setMinMontant={setMinMontant}
      />
    </div>
  );
}

export default Dashboard;
