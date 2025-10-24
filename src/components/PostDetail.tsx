import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { sanityClient, urlFor } from "../lib/sanity";
import { PortableText } from "@portabletext/react";
import { Helmet } from "react-helmet-async";
import "../styles/postdetail.css";

type Post = {
  title: string;
  mainImage?: any;
  publishedAt?: string;
  author?: { name?: string };
  body?: any[];
};

export default function PostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const query = `
      *[_type == "post" && slug.current == $slug][0]{
        title,
        mainImage,
        publishedAt,
        body,
        "author": author->{name}
      }
    `;

    sanityClient.fetch<Post>(query, { slug }).then((data) => {
      setPost(data);
      setLoading(false);
    });
  }, [slug]);

  if (loading) return <p className="loading">Cargando artículo...</p>;
  if (!post) return <p>No se encontró este artículo.</p>;

  // 🧠 Crear una descripción automática (primeros 150 caracteres del texto)
  const description =
    post.body && post.body.length > 0
      ? post.body[0]?.children?.[0]?.text?.substring(0, 150) + "..."
      : post.title;

  return (
    <>
      {/* 🧭 SEO dinámico */}
      <Helmet>
        <title>{post.title} | Karlitas Travel</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={description} />
        {post.mainImage && (
          <meta
            property="og:image"
            content={urlFor(post.mainImage).width(1200).url()}
          />
        )}
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Karlitas Travel" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={description} />
      </Helmet>

      <section className="post-detail">
        <div className="container">
          <Link to="/" className="volver">
            ← Volver al inicio
          </Link>

          <h1>{post.title}</h1>

          {post.author?.name && (
            <p className="meta">
              Por {post.author.name} ·{" "}
              {new Date(post.publishedAt || "").toLocaleDateString("es-PE", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          )}

          {post.mainImage && (
            <img
              className="imagen"
              src={urlFor(post.mainImage).width(1000).height(600).url()}
              alt={post.title}
            />
          )}

          <div className="contenido">
            <PortableText value={post.body || []} />
          </div>
        </div>
      </section>
    </>
  );
}
