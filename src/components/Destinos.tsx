import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/destinos.css";
import Reveal from "./Reveal";

const destinos = [
  {
    id: 1,
    nombre: "Cusco",
    descripcion: "Capital del Imperio Inca y puerta a Machu Picchu.",
    etiquetas: ["historia", "cultura", "montaña"],
    imagen:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/33/fc/ba/cusco.jpg?w=2400&h=1000&s=1",
  },
  {
    id: 2,
    nombre: "Arequipa",
    descripcion: "La Ciudad Blanca, famosa por su arquitectura y gastronomía.",
    etiquetas: ["gastronomía", "arquitectura", "volcanes"],
    imagen:
      "https://machupicchuviajesperu.com/wp-content/uploads/2025/02/el-volcan-misti-datos-curios-de-arequipa.webp",
  },
  {
    id: 3,
    nombre: "Iquitos",
    descripcion: "La Amazonía viva con su fauna, ríos y selva impresionante.",
    etiquetas: ["selva", "río", "naturaleza"],
    imagen:
      "https://www.tangol.com/Blog/Fotos/iquitos-the-amazon-area-of-peru_0_201802011238160-resized.webp",
  },
  {
    id: 4,
    nombre: "Paracas",
    descripcion: "Reserva Nacional, islas Ballestas y deportes de viento.",
    etiquetas: ["mar", "fauna", "relax"],
    imagen:
      "https://cuscoapustours.com/wp-content/uploads/2025/04/huacachina-2.webp",
  },
  {
    id: 5,
    nombre: "Huaraz",
    descripcion:
      "Cordillera Blanca con lagunas turquesa y rutas de alta montaña.",
    etiquetas: ["montaña", "trekking", "aventura"],
    imagen:
      "https://www.ytuqueplanes.com/imagenes/fotos/novedades/interna-laguna-llaca-huaraz.jpg",
  },

  {
    id: 6,
    nombre: "Iquitos",
    descripcion: "La Amazonía viva con su fauna, ríos y selva impresionante.",
    etiquetas: ["selva", "río", "naturaleza"],
    imagen:
      "https://www.tangol.com/Blog/Fotos/iquitos-the-amazon-area-of-peru_0_201802011238160-resized.webp",
  },
];

function Destinos() {
  const [busqueda, setBusqueda] = useState("");
  const [etiquetaSeleccionada, setEtiquetaSeleccionada] = useState("");

  const etiquetasUnicas = Array.from(new Set(destinos.flatMap((d) => d.etiquetas)));

  const filtrados = destinos.filter((d) => {
    const coincideTexto = `${d.nombre} ${d.descripcion} ${d.etiquetas.join(" ")}`
      .toLowerCase()
      .includes(busqueda.toLowerCase());
    const coincideEtiqueta = etiquetaSeleccionada
      ? d.etiquetas.includes(etiquetaSeleccionada)
      : true;
    return coincideTexto && coincideEtiqueta;
  });

  return (
    <section id="destinos" className="destinos">
      <div className="container">
        <h2>Destinos destacados</h2>

        <Reveal>
          <div className="buscador">
            <input
              type="text"
              placeholder="Busca una ciudad, región o palabra clave..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
        </Reveal>

        <div className="etiquetas">
          {etiquetasUnicas.map((et) => (
            <button
              key={et}
              onClick={() =>
                setEtiquetaSeleccionada(etiquetaSeleccionada === et ? "" : et)
              }
              className={etiquetaSeleccionada === et ? "tag tag-activa" : "tag"}
            >
              #{et}
            </button>
          ))}
        </div>

        <Reveal>
          <div className="grid">
            <AnimatePresence mode="wait">
              {filtrados.length > 0 ? (
                filtrados.map((d) => (
                  <motion.div
                    key={d.id}
                    className="card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <img src={d.imagen} alt={d.nombre} />
                    <h3>{d.nombre}</h3>
                    <p>{d.descripcion}</p>
                    <div className="etiquetas-card">
                      {d.etiquetas.map((e) => (
                        <span key={e} className="mini-tag">
                          #{e}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.p
                  key="noresult"
                  className="no-resultados"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  No se encontraron destinos que coincidan con tu búsqueda.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Destinos;

