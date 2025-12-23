import id from "@/locales/id.json";
import en from "@/locales/en.json";

const dictionaries = { id, en };

export function getDictionary(locale) {
  return dictionaries[locale] || dictionaries["id"];
}
