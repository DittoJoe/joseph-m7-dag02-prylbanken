import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Prylar from "./Prylar.tsx";
import { prylar } from "../data/prylar.ts";

describe("Prylar", () => {
  it("har rubriken Prylar att låna (nivå 2)", () => {
    render(<Prylar prylar={prylar} />);
    expect(screen.getByRole("heading", { level: 2, name: "Prylar att låna" })).toBeInTheDocument();
  });
  it("visar ett kort per pryl", () => {
    render(<Prylar prylar={prylar} />);
    expect(screen.getAllByRole("article")).toHaveLength(prylar.length);
  });
  it("visar namnen på prylarna", () => {
    render(<Prylar prylar={prylar.slice(0, 2)} />);
    expect(screen.getByRole("heading", { level: 3, name: "Borrmaskin" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Stege" })).toBeInTheDocument();
  });
  it("visar Inga prylar än. när listan är tom", () => {
    render(<Prylar prylar={[]} />);
    expect(screen.getByText("Inga prylar än.")).toBeInTheDocument();
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
  });
});
