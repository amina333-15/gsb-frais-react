import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL, getCurrentUser } from "../services/authService";
import FraisForm from "../components/FraisForm";

function FraisAdd() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAddFrais = async ({ anneeMois, nbJustificatifs }) => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Token manquant");

      const fraisData = {
        anneemois: anneeMois,
        nbjustificatifs: parseInt(nbJustificatifs, 10),
        id_visiteur: getCurrentUser()["id_visiteur"],
      };

      await axios.post(`${API_URL}frais/ajout`, fraisData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Erreur lors de l'enregistrement"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="frais-add-page">
      <h1>Ajouter une note de frais</h1>
      <FraisForm onSubmit={handleAddFrais} loading={loading} error={error} />
    </div>
  );
}

export default FraisAdd;
