import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import PrylKort from "./PrylKort.tsx";
import type { Pryl } from "../types.ts";

const borrmaskin: Pryl = { id: 1, namn: "Borrmaskin", kategori: "Verktyg", prisPerDag: 40, emoji: "🔧", ledig: true, agare: "Sara" };
const utlanad: Pryl = { ...borrmaskin, id: 3, namn: "Cykelpump", ledig: false };

describe("PrylKort", () => {
  it("är ett kort (article)", () => {
    render(<PrylKort pryl={borrmaskin} />);
    expect(screen.getByRole("article")).toBeInTheDocument();
  });
  it("visar prylens namn som rubrik nivå 3", () => {
    render(<PrylKort pryl={borrmaskin} />);
    expect(screen.getByRole("heading", { level: 3, name: "Borrmaskin" })).toBeInTheDocument();
  });
  it("visar kategori och ägare", () => {
    render(<PrylKort pryl={borrmaskin} />);
    expect(screen.getByText("Verktyg")).toBeInTheDocument();
    expect(screen.getByText("Ägare: Sara")).toBeInTheDocument();
  });
  it("visar priset per dag med formatPris", () => {
    render(<PrylKort pryl={borrmaskin} />);
    expect(screen.getByText("40 kr per dag")).toBeInTheDocument();
  });
  it("visar Ledig och en aktiv Låna-knapp för en ledig pryl", () => {
    render(<PrylKort pryl={borrmaskin} />);
    expect(screen.getByText("Ledig")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Låna" })).toBeEnabled();
  });
  it("visar Utlånad och en avstängd Låna-knapp för en utlånad pryl", () => {
    render(<PrylKort pryl={utlanad} />);
    expect(screen.getByText("Utlånad")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Låna" })).toBeDisabled();
  });
});
