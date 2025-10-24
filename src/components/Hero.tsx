import "../styles/hero.css";
import Reveal from "./Reveal";

function Hero() {
  const handleScroll = () => {
    const destinoSection = document.getElementById("destinos");
    if (destinoSection) {
      destinoSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero">
      <div className="overlay">
        <Reveal>
          <div className="hero-content">
            <h2>Descubre el Perú auténtico</h2>
            <p>
              Rutas curadas, guías locales y experiencias memorables en costa,
              sierra y selva.
            </p>
            <button className="btn-explorar" onClick={handleScroll}>
              Explorar ahora
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Hero;
