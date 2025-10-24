import "../styles/experiencias.css";
import Reveal from "./Reveal";

const experiencias = [
  {
    titulo: "Aventura",
    descripcion: "Trekking, rafting y ascensos para todos los niveles.",
    icono: "⛰️",
  },
  {
    titulo: "Bienestar",
    descripcion: "Termales, spas andinos y retiros naturales.",
    icono: "🌞",
  },
  {
    titulo: "Navegación",
    descripcion: "Cruceros fluviales por la Amazonía y lagunas altoandinas.",
    icono: "🚤",
  },
];

function Experiencias() {
  return (
    <section id="experiencias" className="experiencias">
      <div className="container">
        <Reveal>
          <h2>Experiencias que te encantarán</h2>
        </Reveal>

        <div className="grid">
          {experiencias.map((exp, i) => (
            <Reveal key={exp.titulo} delay={i * 0.06}>
              <div className="exp-card">
                <div className="icon">{exp.icono}</div>
                <h3>{exp.titulo}</h3>
                <p>{exp.descripcion}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experiencias;
