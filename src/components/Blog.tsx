import { useEffect, useState } from "react";
import { sanityClient, urlFor } from "../lib/sanity";
import Reveal from "./Reveal";
import "../styles/blog.css";

// 🧩 Definimos el tipo de datos
type Post = {
  _id: string;
  title: string;
  slug?: { current: string };
  excerpt?: string;
  publishedAt?: string;
  mainImage?: any;
  author?: { name?: string };
};

const query = `
*[_type == "post"] | order(publishedAt desc)[0...6]{
  _id,
  title,
  slug,
  excerpt,
  publishedAt,
  mainImage,
  "author": author-> { name }
}
`;

export default function Blog() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    sanityClient
      .fetch<Post[]>(query)
      .then((data) => setPosts(data))
      .catch((error) => console.error("Error al cargar posts:", error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="blog" className="blog">
      <div className="container">
        <Reveal>
          <h2>Últimos artículos</h2>
          <p className="sub">
            Guías, tips y cultura para planear tu viaje por el Perú.
          </p>
        </Reveal>

        {loading ? (
          <p>Cargando artículos...</p>
        ) : posts.length === 0 ? (
          <p>No hay artículos publicados aún.</p>
        ) : (
          <div className="grid">
            {posts.map((p) => (
              <Reveal key={p._id}>
                <div className="post">
                  {/* Imagen principal */}
                  {p.mainImage && (
                    <img
                      src={urlFor(p.mainImage).width(800).height(480).fit("crop").url()}
                      alt={p.title}
                      loading="lazy"
                    />
                  )}

                  {/* Título */}
                  <h3>{p.title}</h3>

                  {/* Fecha y autor */}
                  <p className="fecha">
                    {p.publishedAt
                      ? new Date(p.publishedAt).toLocaleDateString("es-PE", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })
                      : ""}
                    {p.author?.name ? ` · ${p.author.name}` : ""}
                  </p>

                  {/* Resumen */}
                  <p>{p.excerpt}</p>

                  {/* Enlace (detalle futuro con router) */}
                  <a href={`/blog/${p.slug?.current}`} className="leer-mas">
                    Leer más →
                    </a>

                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
