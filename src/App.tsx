import { Routes, Route, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Destinos from "./components/Destinos";
import Experiencias from "./components/Experiencias";
import Testimonios from "./components/Testimonios";
import CTA from "./components/CTA";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";
import Blog from "./components/Blog";
import Mapa from "./components/Mapa";
import PostDetail from "./components/PostDetail";
import Loader from "./components/Loader"; // 👈 nuevo

function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  // ⏱️ Mostrar loader al iniciar
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <Helmet>
        <title>Karlitas Travel | Descubre el Perú auténtico</title>
        <meta
          name="description"
          content="Karlitas Travel: agencia de turismo peruana con experiencias únicas en la costa, sierra y selva. Descubre los destinos más auténticos del Perú."
        />
      </Helmet>

      <Header />

      {/* ✨ Transiciones entre rutas */}
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <Routes location={location} key={location.pathname}>
            {/* Página principal */}
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <Destinos />
                  <Mapa />
                  <Experiencias />
                  <Blog />
                  <Testimonios />
                  <CTA />
                  <Contacto />
                </>
              }
            />

            {/* Página de detalle del post */}
            <Route path="/blog/:slug" element={<PostDetail />} />
          </Routes>
        </motion.div>
      </AnimatePresence>

      <Footer />
      <ScrollTop />
    </>
  );
}

export default App;
