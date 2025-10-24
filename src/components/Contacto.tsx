import React, { useRef, useState } from "react";
import "../styles/contacto.css";
import Reveal from "./Reveal";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";

type Status = { type: "idle" | "sending" | "success" | "error"; message?: string };

function Contacto() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = (form: HTMLFormElement) => {
    const nombre = (form.elements.namedItem("nombre") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
    const mensaje = (form.elements.namedItem("mensaje") as HTMLTextAreaElement).value.trim();

    const newErrors: { [key: string]: string } = {};
    if (!nombre) newErrors.nombre = "Campo requerido";
    if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Correo inválido";
    if (mensaje.length < 10) newErrors.mensaje = "Mínimo 10 caracteres";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    if (!validate(formRef.current)) {
      setStatus({ type: "error", message: "Por favor corrige los errores." });
      return;
    }
    try {
      setStatus({ type: "sending" });
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );
      setStatus({ type: "success", message: "¡Mensaje enviado con éxito!" });
      formRef.current.reset();
      setErrors({});
    } catch {
      setStatus({ type: "error", message: "No se pudo enviar, intenta nuevamente." });
    }
  };

  return (
    <section id="contacto" className="contacto">
      <div className="container">
        <Reveal>
          <h2>Contáctanos</h2>
          <p className="sub">¿Tienes dudas o quieres un itinerario a medida? Escríbenos.</p>
        </Reveal>

        <Reveal>
          <form ref={formRef} onSubmit={onSubmit} className="form">
            <div className="row">
              <div className="field">
                <label htmlFor="nombre">Nombre</label>
                <input id="nombre" name="nombre" type="text" placeholder="Tu nombre"
                  className={errors.nombre ? "error" : ""}/>
                {errors.nombre && <span className="msg-error">{errors.nombre}</span>}
              </div>
              <div className="field">
                <label htmlFor="email">Correo</label>
                <input id="email" name="email" type="email" placeholder="tucorreo@ejemplo.com"
                  className={errors.email ? "error" : ""}/>
                {errors.email && <span className="msg-error">{errors.email}</span>}
              </div>
            </div>

            <div className="row">
              <div className="field">
                <label htmlFor="personas">Personas</label>
                <input id="personas" name="personas" type="number" min={1} placeholder="2" />
              </div>
              <div className="field">
                <label htmlFor="fecha">Fecha tentativa</label>
                <input id="fecha" name="fecha" type="date" />
              </div>
            </div>

            <div className="field">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea id="mensaje" name="mensaje" rows={5}
                placeholder="Cuéntanos destino, fechas, presupuesto..."
                className={errors.mensaje ? "error" : ""}/>
              {errors.mensaje && <span className="msg-error">{errors.mensaje}</span>}
            </div>

            <button className="btn-submit" type="submit" disabled={status.type === "sending"}>
              {status.type === "sending" ? "Enviando..." : "Enviar mensaje"}
            </button>
            {status.type !== "idle" && <p className={`status ${status.type}`}>{status.message}</p>}
          </form>
        </Reveal>

        <Reveal>
          <div className="info">
            <div>
              <strong>WhatsApp:</strong> +51 999 999 999
            </div>
            <div>
              <strong>Email:</strong> hola@andestravel.pe
            </div>
            <div>
              <strong>Horario:</strong> Lun–Vie 9:00–18:00 (GMT-5)
            </div>
          </div>
        </Reveal>

        {/* ✅ Modal de confirmación */}
        <AnimatePresence>
          {status.type === "success" && (
            <motion.div
              className="modal-success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <p>🎉 ¡Gracias por tu mensaje! Te contactaremos pronto.</p>
              <button onClick={() => setStatus({ type: "idle" })}>X</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default Contacto;
