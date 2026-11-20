import { useState } from "react";
import "./App.css";
import StudentCard from "./components/StudentCard.jsx";
import Navbar from "./components/Navbar.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import StudentForm from "./StudentForm";
import img1 from "./assets/img.jpg";
import img2 from "./assets/OIP.webp";
import img3 from "./assets/image3.avif";
import img4 from "./assets/img4.avif";

const etudiantsInitial = [
  {
    id: 1,
    NomPrenom: "Arij Ben Nasrallah",
    Email: "ariijbenna@gmail.com",
    Telephone: "99 999 999",
    Filiere: "Genie logiciel et systeme d'information",
    Groupe: "GLSI 2",
    Ville: "Mahdia",
    image: img1,
  },
  {
    id: 2,
    NomPrenom: "Slim Boubaker",
    Email: "slim.boubaker@gmail.com",
    Telephone: "99 999 999",
    Filiere: "Genie logiciel",
    Groupe: "GLSI 2",
    Ville: "Mahdia",
    image: img2,
  },
  {
    id: 3,
    NomPrenom: "Sarra Trabelsi",
    Email: "sarra.trabelsi@gmail.com",
    Telephone: "22 345 678",
    Filiere: "Genie logiciel",
    Groupe: "GLSI 1",
    Ville: "Sousse",
    image: img3,
  },
  {
    id: 4,
    NomPrenom: "Mariem Khalfallah",
    Email: "mariem.khalfallah@gmail.com",
    Telephone: "27 567 890",
    Filiere: "Genie logiciel",
    Groupe: "GLSI 2",
    Ville: "Tunis",
    image: img4,
  },
];

function App() {
  const [etudiants, setEtudiants] = useState(etudiantsInitial);
  const [filtre, setFiltre] = useState("");

  // Reçoit l'objet du formulaire (nom, prenom, email...) et le
  // transforme au format utilisé par StudentCard (NomPrenom, Email...)
  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      id: Date.now(),
      NomPrenom: nouvelEtudiant.prenom + " " + nouvelEtudiant.nom,
      Email: nouvelEtudiant.email,
      Telephone: nouvelEtudiant.telephone,
      Filiere: nouvelEtudiant.filiere,
      AnneeEtude: nouvelEtudiant.anneeEtude,
      Groupe: nouvelEtudiant.groupe,
      Ville: nouvelEtudiant.ville,
      image: nouvelEtudiant.image,
    };
    setEtudiants((anciensEtudiants) => [...anciensEtudiants, etudiantAvecId]);
  }

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.Filiere.includes(filtre)
  );

  const supprimerEtudiant = (id) => {
    setEtudiants(etudiants.filter((etudiant) => etudiant.id !== id));
  };

  const modifierEtudiant = (id) => {
    const nouveauNom = prompt("Entrez le nouveau nom :");
    if (nouveauNom) {
      setEtudiants(
        etudiants.map((etudiant) =>
          etudiant.id === id ? { ...etudiant, NomPrenom: nouveauNom } : etudiant
        )
      );
    }
  };

  return (
    <>
      <Header />
      <Navbar />

      <StudentForm onAjouterEtudiant={ajouterEtudiant} />

      <div className="toolbar">
        <select value={filtre} onChange={(e) => setFiltre(e.target.value)}>
          <option value="">Toutes les filières</option>
          <option value="Genie logiciel et systeme d'information">
            Genie logiciel et systeme d'information
          </option>
          <option value="Genie logiciel">Genie logiciel</option>
        </select>
      </div>

      <div className="Container">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            onSupprimer={() => supprimerEtudiant(etudiant.id)}
            onModifier={() => modifierEtudiant(etudiant.id)}
            NomPrenom={etudiant.NomPrenom}
            Email={etudiant.Email}
            Telephone={etudiant.Telephone}
            Groupe={etudiant.Groupe}
            Ville={etudiant.Ville}
            image={etudiant.image}
          />
        ))}
      </div>

      <Footer />
    </>
  );
}

export default App;