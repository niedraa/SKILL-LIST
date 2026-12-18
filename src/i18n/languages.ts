/** Languages the interface is translated into. Skill content (titles, instructions, proofs) stays in English. */
export const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "es", name: "Español" },
  { code: "de", name: "Deutsch" },
  { code: "it", name: "Italiano" },
  { code: "pt", name: "Português" },
  { code: "nl", name: "Nederlands" },
  { code: "pl", name: "Polski" },
  { code: "tr", name: "Türkçe" },
  { code: "ru", name: "Русский" },
  { code: "uk", name: "Українська" },
  { code: "ja", name: "日本語" },
  { code: "zh", name: "简体中文" },
  { code: "ko", name: "한국어" },
  { code: "hi", name: "हिन्दी" },
  { code: "id", name: "Bahasa Indonesia" },
  { code: "ar", name: "العربية", dir: "rtl" },
] as const;

export type Lang = (typeof LANGUAGES)[number]["code"];
export const LANG_CODES = LANGUAGES.map((l) => l.code) as readonly Lang[];

export function isLang(x: string | null | undefined): x is Lang {
  return !!x && (LANG_CODES as readonly string[]).includes(x);
}

/** "pt-BR" → "pt", "zh-Hans-CN" → "zh"; unknown → null. */
export function matchLang(tag: string | null | undefined): Lang | null {
  const base = (tag ?? "").toLowerCase().split(/[-_]/)[0];
  return isLang(base) ? base : null;
}

export const RTL = new Set<string>(LANGUAGES.filter((l) => "dir" in l && l.dir === "rtl").map((l) => l.code));
