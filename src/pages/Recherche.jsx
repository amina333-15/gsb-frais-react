import axios from "axios";
import { API_URL } from "../services/authService";

function Recherche() {
  const [recherche, setRecherche] = useState("");
  const [regions, setRegions] = useState([]);
  const [idRegion, setIdRegion] = useState("");
  const [resultats, setResultats] = useState([]);
  const [erreur, setErreur] = useState("");

  // Charger les régions au chargement
  useEffect(() => {
    axios.get(`${API_URL}regions`)
      .then(res => setRegions(res.data))
      .catch(() => setErreur("Impossible de charger les régions"));
  }, []);

  // Recherche par texte
  const rechercherTexte = async (e) => {
    e.preventDefault();
    setErreur("");

    try {
      const res = await axios.post(`${API_URL}rechercherVisiteur`, {
        recherche: recherche
      });
      setResultats(res.data);
    } catch (err) {
      setErreur("Aucun visiteur trouvé");
    }
  };

  // Recherche par région
  const rechercherRegion = async (e) => {
    e.preventDefault();
    setErreur("");

    try {
      const res = await axios.get(`${API_URL}region/${idRegion}/visiteurs`);
      setResultats(res.data);
    } catch (err) {
      setErreur("Aucun visiteur trouvé pour cette région");
    }
  };

  return (
    <div className="container">

      <h1><i className="bi bi-search"></i> Recherche visiteur</h1>

      <hr />
      <h3>Rechercher des visiteurs par nom, secteur ou labo</h3>

      <form onSubmit={rechercherTexte}>
        <input
          type="text"
          className="form-control"
          placeholder="Tapez un nom, un secteur ou un labo"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          required
        />
        <button className="btn btn-primary mt-2">
          Rechercher
        </button>
      </form>

      <hr />
      <h3>Ou rechercher des visiteurs par région</h3>

      <form onSubmit={rechercherRegion}>
        <select
          className="form-control"
          value={idRegion}
          onChange={(e) => setIdRegion(e.target.value)}
          required
        >
          <option value="">-- Sélectionner une région --</option>
          {regions.map((r) => (
            <option key={r.id_region} value={r.id_region}>
              {r.nom_region}
            </option>
          ))}
        </select>

        <button className="btn btn-success mt-2">
          Rechercher
        </button>
      </form>

      {erreur && <div className="alert alert-danger mt-3">{erreur}</div>}

      {/* Résultats */}
      {resultats.length > 0 && (
        <div className="mt-4">
          <h3>Résultats :</h3>
          <ul className="list-group">
            {resultats.map((v) => (
              <li key={v.id_visiteur} className="list-group-item">
                {v.nom_visiteur} {v.prenom_visiteur}
              </li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
}

export default Recherche;