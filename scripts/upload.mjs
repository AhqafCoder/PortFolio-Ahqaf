import { v2 as cloudinary } from "cloudinary";
import { readdir } from "node:fs/promises";
if (!process.env.CLOUDINARY_URL) throw Error("Add CLOUDINARY_URL to .env.local first");
const files = (await readdir("public/portfolio", { recursive: true })).filter((f) =>
  /\.(png|webp|jpg|jpeg)$/i.test(f),
);
for (const file of ["profile.jpg", ...files]) {
  const key = file.replace(/\.[^.]+$/, "");
  try {
    const result = await cloudinary.uploader.upload(
      key === "profile" ? "public/me.jpg" : "public/portfolio/" + file,
      {
        public_id: key.split("/").pop(),
        folder: ["portfolio", ...key.split("/").slice(0, -1)].join("/"),
        overwrite: false,
        resource_type: "image",
      },
    );
    console.log(result.public_id);
  } catch (e) {
    console.error("Upload failed", key, e.http_code);
    process.exitCode = 1;
  }
}
