import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Header from "./Header.tsx";

describe("Header", () => {
  it("är sidans topp (header)", () => {
    render(<Header />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
  });

  it("visar Prylbanken som rubrik nivå 1", () => {
    render(<Header />);
    expect(screen.getByRole("heading", { level: 1, name: "Prylbanken" })).toBeInTheDocument();
  });

  it("visar sloganen", () => {
    render(<Header />);
    expect(screen.getByText("Låna prylar av dina grannar")).toBeInTheDocument();
  });

  it("har en meny med de tre länkarna Start, Prylar och Om oss", () => {
    render(<Header />);
    const meny = screen.getByRole("navigation", { name: "Huvudmeny" });
    const lankar = Array.from(meny.querySelectorAll("a")).map((a) => a.textContent);
    expect(lankar).toEqual(["Start", "Prylar", "Om oss"]);
  });
});
