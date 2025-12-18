import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../services/authService";
import FraisForm from "../components/FraisForm";

function FraisEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [frais, setFrais] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Récupération du frais à modifier
  useEffect(() => {
    const fetchFrais = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("Token manquant");

        const response = await axios.get(`${API_URL}frais/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setFrais(response.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFrais();
  }, [id]);

  // Fonction de mise à jour
  const handleUpdateFrais = async ({ idFrais, anneeMois, nbJustificatifs, montant }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Token manquant");

      const fraisData = {
        id_frais: idFrais,
        anneemois: anneeMois,
        nbjustificatifs: parseInt(nbJustificatifs, 10),
        montantvalide: parseFloat(montant),
      };

      await axios.post(`${API_URL}frais/modif`, fraisData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  if (loading) return <div>Chargement...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;

  return (
    <FraisForm
      frais={frais}
      onSubmit={handleUpdateFrais}   
      loading={false}
      error={error}
    />
  );
}

export default FraisEdit;
