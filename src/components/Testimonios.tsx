import "../styles/testimonios.css";
import Reveal from "./Reveal";

const testimonios = [
  {
    nombre: "Ana P.",
    texto:
      "Viaje impecable, atención de primera y rutas auténticas. ¡Volvería sin dudar!",
  },
  {
    nombre: "Carlos M.",
    texto:
      "Increíble experiencia. Los guías súper amables y bien informados.",
  },
  {
    nombre: "Laura G.",
    texto:
      "Me encantó la organización. Todo a tiempo y muy profesional.",
  },
];

function Testimonios() {
  return (
    <section className="testimonios">
      <div className="container">
        <Reveal>
          <h2>Lo que dicen nuestros viajeros</h2>
        </Reveal>

        <div className="grid">
          {testimonios.map((t, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div className="testimonio">
                <p className="texto">“{t.texto}”</p>
                <p className="autor">— {t.nombre}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonios;
