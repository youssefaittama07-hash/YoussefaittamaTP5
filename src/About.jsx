import { useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();

  const allerAccueil = () => {
    navigate("/");
  };

  return (
    <div>
      <h1>À Propos</h1>


      <button onClick={allerAccueil}>Retour à l'accueil</button>
    </div>
  );
}

export default About;
