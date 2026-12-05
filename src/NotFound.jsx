import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div>
      <h1>Erreur 404 : Page Non Trouvée</h1>
      <p>Désolé, la page que vous cherchez n'existe pas.</p>
      <Link to="/">Retour à l'accueil</Link>
    </div>
  );
}

export default NotFound;
