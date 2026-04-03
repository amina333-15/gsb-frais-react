import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../services/authService";
import Top10LaboratoireTable from "../components/Top10LaboratoireTable";

function Top10Laboratoires() {
  const [top10, setTop10] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await axios.get(`${API_URL}top10laboratoires`);
        const data = res.data;

        const counts = {};
        data.forEach((item) => {
          const labo = item.nom_laboratoire;
          if (!counts[labo]) counts[labo] = 0;
          counts[labo]++;
        });

        const result = Object.entries(counts)
          .map(([nom_laboratoire, total_activites]) => ({
            nom_laboratoire,
            total_activites,
          }))
          .sort((a, b) => b.total_activites - a.total_activites)
          .slice(0, 10);

        setTop10(result);
      } catch (error) {
        console.error("Erreur chargement Top 10 :", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return <p className="mt-4 text-center">Chargement...</p>;
  }

  return (
    <div className="container mt-4">
      <h1>Top 10 des laboratoires</h1>
      <Top10LaboratoireTable labos={top10} />
    </div>
  );
}

export default Top10Laboratoires;
