// Bonus · Record<Kategori, string>: ett objekt med EN nyckel för varje kategori.
// UPPGIFT: Fyll i en kort beskrivning för varje kategori. TypeScript klagar om du glömmer en.
import type { Kategori } from "../types.ts";

export const kategoriBeskrivning: Record<Kategori, string> = {
  Verktyg: "",
  Sport: "",
  Fest: "",
  Trädgård: "",
  Teknik: "",
};

// UPPGIFT: returnera beskrivningen för kategorin
export function beskrivKategori(kategori: Kategori): string {
  void kategori;
  return "";
}
