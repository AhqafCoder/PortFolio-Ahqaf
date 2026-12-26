import { v2 as cloudinary } from "cloudinary";
import { unstable_cache } from "next/cache";

type Photo = { url: string; caption?: string; fields?: Record<string, string> };
export type Media = Record<string, Photo>;
const list = unstable_cache(
  async () => {
    const images: Media = {};
    let cursor: string | undefined;
    do {
      const page = await cloudinary.api.resources({
        type: "upload",
        resource_type: "image",
        prefix: "portfolio/",
        context: true,
        max_results: 500,
        next_cursor: cursor,
        timeout: 6000,
      });
      for (const image of page.resources) {
        const id = image.public_id.slice("portfolio/".length);
        images[id] = {
          url: cloudinary.url(image.public_id, {
            secure: true,
            version: image.version,
            width: id.startsWith("experience/") ? 160 : 1500,
            crop: "limit",
            quality: "auto",
            fetch_format: "auto",
          }),
          caption: image.context?.custom?.caption,
          fields: image.context?.custom,
        };
      }
      cursor = page.next_cursor;
    } while (cursor);
    return images;
  },
  ["portfolio-media-v1"],
  { revalidate: 300 },
);

export async function media(): Promise<Media> {
  if (!process.env.CLOUDINARY_URL) return {};
  try {
    return await list();
  } catch {
    console.warn("Cloudinary unavailable. Using portfolio assets.");
    return {};
  }
}
