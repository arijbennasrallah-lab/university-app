import { Link } from "react-router-dom";
import "./StudentCard.css";

function StudentCard({ etudiant, onSupprimer, onModifier }) {
  return (
    <article className="card">
      {etudiant.image && (
        <img
          className="student-image"
          src={etudiant.image}
          alt={`${etudiant.prenom} ${etudiant.nom}`}
        />
      )}
      <h2>Fiche étudiant</h2>
      <p>Nom & Prénom : {etudiant.prenom} {etudiant.nom}</p>
      <p>Filière : {etudiant.filiere}</p>
      <p>Année : {etudiant.anneeEtude}</p>
      <p>Groupe : {etudiant.groupe}</p>

      <div className="card-actions">
        <Link to={`/etudiants/${etudiant.id}`}>Voir détails</Link>
        <button onClick={() => onModifier(etudiant)}>Modifier</button>
        <button onClick={() => onSupprimer(etudiant.id)}>Supprimer</button>
      </div>
    </article>
  );
}

export default StudentCard;