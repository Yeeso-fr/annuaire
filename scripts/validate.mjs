// Checks every profile before it can reach the website.
// Run: npm install && npm run validate
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import { parse } from "yaml";
import { z } from "zod";

const ROLES = {
  personnes: ["bureau", "leader", "membre", "soutien"],
  entreprises: [
    "mecene",
    "mecene-competences",
    "partenaire",
    "sponsor",
    "donateur",
    "hote",
  ],
};
const PHOTO_EXTENSIONS = [".webp", ".jpg", ".jpeg", ".png"];
const MAX_PHOTO_BYTES = 300 * 1024;

const profileSchema = (folder, { needsConsent }) =>
  z
    .object({
      nom: z.string().min(1),
      metier: z.string().optional(),
      ville: z.string().optional(),
      squads: z.array(z.string()).optional(),
      photo: z.string().optional(),
      depuis: z.number().int().min(2019).max(new Date().getFullYear()).optional(),
      roles: z
        .array(
          z
            .object({
              role: z.enum(ROLES[folder]),
              detail: z.string().optional(),
            })
            .strict(),
        )
        .min(1),
      pourquoi: z.string().optional(),
      linkedin: z.url().optional(),
      consentement: needsConsent
        ? z.union([z.date(), z.iso.date()])
        : z.union([z.date(), z.iso.date()]).optional(),
    })
    // No extra field: nothing else (email, phone…) can be published.
    .strict();

const errors = [];

function check(base, folder, needsConsent) {
  const dir = join(base, folder);
  if (!existsSync(dir)) return 0;
  const files = readdirSync(dir).filter((name) => /\.ya?ml$/.test(name));
  for (const name of files) {
    const label = join(dir, name);
    if (!/^[a-z0-9-]+\.ya?ml$/.test(name)) {
      errors.push(`${label} : nom de fichier en minuscules, chiffres et tirets uniquement`);
    }
    let data;
    try {
      data = parse(readFileSync(label, "utf8"));
    } catch (error) {
      errors.push(`${label} : YAML invalide (${error.message})`);
      continue;
    }
    const result = profileSchema(folder, { needsConsent }).safeParse(data);
    if (!result.success) {
      for (const issue of result.error.issues) {
        errors.push(`${label} : ${issue.path.join(".") || "fiche"} : ${issue.message}`);
      }
      continue;
    }
    const photo = result.data.photo;
    if (photo) {
      const path = join(dir, photo);
      if (!existsSync(path)) errors.push(`${label} : photo introuvable (${photo})`);
      else {
        if (!PHOTO_EXTENSIONS.includes(extname(photo).toLowerCase())) {
          errors.push(`${label} : photo en ${PHOTO_EXTENSIONS.join(", ")} uniquement`);
        }
        if (statSync(path).size > MAX_PHOTO_BYTES) {
          errors.push(`${label} : photo trop lourde (300 Ko maximum)`);
        }
      }
    }
  }
  return files.length;
}

let count = 0;
for (const folder of ["personnes", "entreprises"]) {
  count += check(".", folder, true);
  count += check("a-valider", folder, false);
}

if (errors.length) {
  console.error(`${errors.length} erreur(s) :\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`${count} fiche(s) valide(s).`);
