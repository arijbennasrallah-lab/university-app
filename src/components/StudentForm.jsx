import { useState } from "react";
import "./StudentForm.css";

const VIDE = {
  prenom: "",
  nom: "",
  email: "",
  telephone: "",
  filiere: "",
  anneeEtude: "",
  groupe: "",
  ville: "",
};

function StudentForm({ etudiantAModifier, onAjouter, onModifier }) {
  const [form, setForm] = useState(etudiantAModifier ?? VIDE);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (etudiantAModifier) {
      onModifier(form);
    } else {
      onAjouter(form);
    }
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input name="prenom" placeholder="Prénom" value={form.prenom} onChange={handleChange} required />
      <input name="nom" placeholder="Nom" value={form.nom} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input name="telephone" placeholder="Téléphone" value={form.telephone} onChange={handleChange} />
      <input name="filiere" placeholder="Filière" value={form.filiere} onChange={handleChange} required />
      <input name="anneeEtude" placeholder="Année d'étude" value={form.anneeEtude} onChange={handleChange} />
      <input name="groupe" placeholder="Groupe" value={form.groupe} onChange={handleChange} />
      <input name="ville" placeholder="Ville" value={form.ville} onChange={handleChange} />
      <button type="submit">{etudiantAModifier ? "Enregistrer" : "Ajouter"}</button>
    </form>
  );
}

export default StudentForm;
