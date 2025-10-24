import { useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import Reveal from "./Reveal";
import "../styles/mapa.css";

// 📍 Icono personalizado
const icon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854853.png",
  iconSize: [28, 28],
});

type Destino = {
  nombre: string;
  coords: [number, number];
  desc: string;
};

const destinos: Destino[] = [
  { nombre: "Cusco", coords: [-13.532, -71.967], desc: "Capital del Imperio Inca y puerta a Machu Picchu" },
  { nombre: "Arequipa", coords: [-16.409, -71.537], desc: "La Ciudad Blanca, famosa por su arquitectura" },
  { nombre: "Paracas", coords: [-13.855, -76.265], desc: "Reserva Nacional y fauna marina" },
  { nombre: "Iquitos", coords: [-3.749, -73.247], desc: "Puerta a la Amazonía peruana" },
  { nombre: "Huaraz", coords: [-9.532, -77.533], desc: "Cordillera Blanca y lagunas turquesas" },
];

// 📌 Componente para controlar el movimiento del mapa
function FlyToLocation({ coords }: { coords: [number, number] | null }) {
  const map = useMap();

  if (coords) {
    map.flyTo(coords, 8, { duration: 1.5 });
  }

  return null;
}

export default function Mapa() {
  const [selectedCoords, setSelectedCoords] = useState<[number, number] | null>(null);
  const [selectedDestino, setSelectedDestino] = useState<string | null>(null);
  const markerRefs = useRef<Record<string, L.Marker>>({});

  // 📍 Abrir popup del destino seleccionado
  const handleDestinoClick = (nombre: string, coords: [number, number]) => {
    setSelectedCoords(coords);
    setSelectedDestino(nombre);

    // Espera breve antes de abrir el popup
    setTimeout(() => {
      const marker = markerRefs.current[nombre];
      if (marker) marker.openPopup();
    }, 600);
  };

  return (
    <section id="mapa" className="mapa">
      <div className="container">
        <Reveal>
          <h2>Mapa interactivo de destinos</h2>
          <p className="sub">Haz clic en un destino para centrarte en él.</p>
        </Reveal>

        {/* 🧭 Lista de destinos */}
        <Reveal>
          <div className="destinos-lista">
            {destinos.map((d) => (
              <button
                key={d.nombre}
                className={selectedDestino === d.nombre ? "btn-destino active" : "btn-destino"}
                onClick={() => handleDestinoClick(d.nombre, d.coords)}
              >
                {d.nombre}
              </button>
            ))}
          </div>
        </Reveal>

        {/* 🗺️ Mapa */}
        <Reveal>
          <MapContainer
            center={[-9.19, -75.0152]}
            zoom={5}
            scrollWheelZoom={false}
            className="map"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {destinos.map((d) => (
              <Marker
                key={d.nombre}
                position={d.coords}
                icon={icon}
                ref={(ref) => {
                  if (ref) markerRefs.current[d.nombre] = ref;
                }}
              >
                <Popup>
                  <strong>{d.nombre}</strong> <br />
                  {d.desc}
                </Popup>
              </Marker>
            ))}

            {/* 🔄 Control de vuelo */}
            <FlyToLocation coords={selectedCoords} />
          </MapContainer>
        </Reveal>
      </div>
    </section>
  );
}