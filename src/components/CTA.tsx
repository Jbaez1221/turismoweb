import "../styles/cta.css";
import Reveal from "./Reveal";

function CTA() {
  return (
    <section className="cta">
      <div className="overlay">
        <Reveal>
          <div className="content">
            <h2>¿Listo para planear tu próxima aventura?</h2>
            <p>Creación de itinerarios a medida con logística, guías y reservas confirmadas.</p>
            <div className="buttons">
              <button className="btn-primary">Empezar ahora</button>
              <button className="btn-outline">Hablar con un asesor</button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default CTA;
