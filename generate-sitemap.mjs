import fs from "fs";
import { createClient } from "@sanity/client";

// 🧠 Conexión con Sanity
const client = createClient({
  projectId: process.env.VITE_SANITY_PROJECT_ID,
  dataset: process.env.VITE_SANITY_DATASET || "production",
  apiVersion: process.env.VITE_SANITY_API_VERSION || "2025-01-01",
  useCdn: false,
});

// 🌐 Tu dominio principal (ajústalo si cambias)
const SITE_URL = "https://karlitastravel.pe";

// 🚀 Generador de sitemap
async function generateSitemap() {
  // 1️⃣ Consulta todos los slugs de los posts publicados
  const posts = await client.fetch(`*[_type == "post" && defined(slug.current)]{
    "slug": slug.current
  }`);

  // 2️⃣ Páginas fijas del sitio
  const staticPages = [
    "",
    "destinos",
    "experiencias",
    "blog",
    "reservas",
    "contacto",
  ];

  // 3️⃣ Crear estructura XML
  const urls = [
    ...staticPages.map(
      (page) => `<url><loc>${SITE_URL}/${page}</loc></url>`
    ),
    ...posts.map(
      (p) => `<url><loc>${SITE_URL}/blog/${p.slug}</loc></url>`
    ),
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${urls.join("\n")}
  </urlset>`;

  // 4️⃣ Guardar archivo en /public
  fs.writeFileSync("./public/sitemap.xml", sitemap);
  console.log("✅ Sitemap generado correctamente con", urls.length, "urls.");
}

generateSitemap().catch(console.error);
