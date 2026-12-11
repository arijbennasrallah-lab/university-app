import { useState, useContext } from "react";
import "./Etudiants.css";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { StudentContext } from "../context/StudentContext";

function Etudiants() {
  const [recherche, setRecherche] = useState("");
  const { etudiants, setEtudiants } = useContext(StudentContext);

  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  function ajouterEtudiant(nouvelEtudiant) {
    setEtudiants([...etudiants, { ...nouvelEtudiant, id: Date.now() }]);
    setAfficherFormulaire(false);
  }

  function supprimerEtudiant(id) {
    setEtudiants(etudiants.filter((e) => e.id !== id));
  }

  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
  }

  function enregistrerModification(etudiantModifie) {
    setEtudiants(
      etudiants.map((e) => (e.id === etudiantModifie.id ? etudiantModifie : e))
    );
    setEtudiantAModifier(null);
    setAfficherFormulaire(false);
  }

  function basculerFormulaire() {
    setEtudiantAModifier(null);
    setAfficherFormulaire(!afficherFormulaire);
  }

  const etudiantsFiltres = etudiants.filter((e) =>
    e.filiere.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <section className="etudiants">
      <h1>Gestion des étudiants</h1>

      <div className="actions">
        <button className="btn-toggle" onClick={basculerFormulaire}>
          {afficherFormulaire ? "×" : "Ajouter un étudiant"}
        </button>
      </div>

      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          etudiantAModifier={etudiantAModifier}
          onAjouter={ajouterEtudiant}
          onModifier={enregistrerModification}
        />
      )}

      <input
        type="text"
        className="recherche"
        placeholder="Rechercher par filière..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <div className="liste">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            etudiant={etudiant}
            onSupprimer={supprimerEtudiant}
            onModifier={modifierEtudiant}
          />
        ))}
      </div>
    </section>
  );
}

export default Etudiants;