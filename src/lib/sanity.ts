import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

// Cliente Sanity
export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID,  // 👈 lo obtendrás del sanity.config.ts
  dataset: import.meta.env.VITE_SANITY_DATASET || "production",
  apiVersion: import.meta.env.VITE_SANITY_API_VERSION || "2025-01-01",
  useCdn: true, // usa CDN para lecturas rápidas (true = solo lectura)
});

// Helper para imágenes
const builder = imageUrlBuilder(sanityClient);
export function urlFor(source: any) {
  return builder.image(source);
}
