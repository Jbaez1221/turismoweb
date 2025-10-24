import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";


type Coords = [number, number] | null;

type MapaContextType = {
  selectedCoords: Coords;
  setSelectedCoords: (coords: Coords) => void;
};

const MapaContext = createContext<MapaContextType | undefined>(undefined);

export function MapaProvider({ children }: { children: ReactNode }) {
  const [selectedCoords, setSelectedCoords] = useState<Coords>(null);
  return (
    <MapaContext.Provider value={{ selectedCoords, setSelectedCoords }}>
      {children}
    </MapaContext.Provider>
  );
}

export function useMapa() {
  const context = useContext(MapaContext);
  if (!context) throw new Error("useMapa debe usarse dentro de un MapaProvider");
  return context;
}
