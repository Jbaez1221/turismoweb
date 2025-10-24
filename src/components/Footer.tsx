import "../styles/footer.css";
import { Facebook, Instagram, Mail, Music2, Phone} from "lucide-react";

function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="container">
        <div className="col">
          <h3>Andes Travel</h3>
          <p>Inspirando viajes responsables por todo el Perú.</p>
        </div>

        <div className="col">
          <h4>Contacto</h4>
          <p><Phone size={16} /> +51 999 999 999</p>
          <p><Mail size={16} /> hola@andestravel.pe</p>
        </div>

        <div className="col">
          <h4>Síguenos</h4>
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <Instagram size={18} /> Instagram
          </a>

          <a
            href="https://Facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <Facebook size={18} /> Facebook
          </a>

          <a
            href="https://Facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <Music2 size={18} /> Tik Tok
          </a>

        </div>
      </div>
      <div className="copy">
        © {new Date().getFullYear()} Andes Travel. Todos los derechos reservados.
      </div>
    </footer>
  );
}

export default Footer;
