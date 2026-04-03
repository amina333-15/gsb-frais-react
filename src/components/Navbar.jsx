import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaHome, FaTachometerAlt, FaPlusCircle, FaSignOutAlt, FaSignInAlt } from "react-icons/fa";
import "../styles/Navbar.css"


function Navbar() {
  const { user, logoutUser } = useAuth();

  return (
    <nav className="nav">
      <div className="nav-container">
        <div>
          <span><strong>GSB Frais</strong></span>

          <Link to="/" className="nav-link home">
            <FaHome className="icon" /> Accueil
          </Link>

          {user && (
            <>
              <Link to="/dashboard" className="nav-link dashboard">
                <FaTachometerAlt className="icon" /> Tableau de bord
              </Link>

              <Link to="/frais/ajouter" className="nav-link add-frais">
                <FaPlusCircle className="icon" /> Saisir un frais
              </Link>

              <Link to="/recherche" className="nav-link">
                Recherche visiteur
              </Link>

              <Link to="/list-region" className="nav-link">
                Recherche par région
              </Link>

              <Link to="/top10-laboratoires" className="nav-link">
                Top 10 laboratoires
              </Link>

            </>
          )}
        </div>

        <div>
          {user ? (
            <button 
              className="nav-link logout"
              id="logoutUser"
              onClick={logoutUser}
              style={{ 
                background: "none",
                color: "white",
                border: "none",
              }}
            >
              <FaSignOutAlt className="icon" /> Déconnexion
            </button>
          ) : (
            <Link to="/login" className="nav-link login">
              <FaSignInAlt className="icon" /> Connexion
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
