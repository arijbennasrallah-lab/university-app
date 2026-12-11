import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Header } from "./components/Header";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

import Home from "./Pages/Home";
import Etudiants from "./Pages/Etudiants";
import DetailEtudiant from "./Pages/DetailEtudiant";
import Contact from "./Pages/Contact";
import NotFound from "./Pages/NotFound";

import { StudentProvider } from "./context/StudentProvider";

function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <Header />
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/etudiants" element={<Etudiants />} />
          <Route path="/etudiants/:id" element={<DetailEtudiant />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;