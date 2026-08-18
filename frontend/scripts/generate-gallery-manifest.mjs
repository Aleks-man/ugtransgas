import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const galleryDirectory = path.resolve(
  scriptDirectory,
  "../public/works-gallery",
);
const manifestPath = path.join(galleryDirectory, "manifest.json");

const supportedExtensions = new Set([
  ".avif",
  ".gif",
  ".jpeg",
  ".jpg",
  ".png",
  ".webp",
]);

const brandNames = {
  chery: "CHERY",
  ford: "FORD",
  jac: "JAC",
  mercedes: "Mercedes-Benz",
  ssangyong: "SsangYong",
  toyota: "TOYOTA",
  uaz: "УАЗ",
};

const naturalOrder = new Intl.Collator("en", {
  numeric: true,
  sensitivity: "base",
});

function getBrandName(slug) {
  return brandNames[slug] ?? `${slug.charAt(0).toUpperCase()}${slug.slice(1)}`;
}

const galleryEntries = await readdir(galleryDirectory, {
  withFileTypes: true,
});

const brandDirectories = galleryEntries
  .filter((entry) => entry.isDirectory())
  .sort((left, right) => naturalOrder.compare(left.name, right.name));

const manifest = [];

for (const directory of brandDirectories) {
  const slug = directory.name;
  const files = await readdir(path.join(galleryDirectory, slug), {
    withFileTypes: true,
  });

  const images = files
    .filter(
      (entry) =>
        entry.isFile() &&
        supportedExtensions.has(path.extname(entry.name).toLowerCase()),
    )
    .sort((left, right) => naturalOrder.compare(left.name, right.name));

  for (const image of images) {
    manifest.push({
      brand: getBrandName(slug),
      slug,
      src: `/works-gallery/${slug}/${image.name}`,
    });
  }
}

await writeFile(manifestPath, `${JSON.stringify(manifest)}\n`, "utf8");

console.log(
  `Generated ${path.relative(process.cwd(), manifestPath)}: ${manifest.length} images across ${brandDirectories.length} brands.`,
);
