import { useState, useEffect } from "react";
import "../styles/header.css";
import { Mountain } from "lucide-react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 📩 Función de scroll al formulario de reservas
  const handleReservarClick = () => {
    const reservasSection = document.getElementById("contacto");
    if (reservasSection) {
      reservasSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <h1 className="logo">
          <Mountain
            size={22}
            style={{ marginRight: "6px", verticalAlign: "middle" }}
          />
          Karlitas Travel
        </h1>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          ☰
        </button>

        <nav className="nav" style={{ display: menuOpen ? "flex" : "" }}>
          <a href="#destinos">Destinos</a>
          <a href="#experiencias">Experiencias</a>
          <a href="#contacto">Contacto</a>
        </nav>

        {/* ✨ Botón Reservar con scroll suave */}
        <button className="btn-reservar" onClick={handleReservarClick}>
          Reservar
        </button>
      </div>
    </header>
  );
}

export default Header;
