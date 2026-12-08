import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App.tsx";
import { prylar } from "./data/prylar.ts";

describe("App", () => {
  it("har header, main och footer", () => {
    render(<App />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
  it("visar alla prylar från datan", () => {
    render(<App />);
    expect(screen.getAllByRole("article")).toHaveLength(prylar.length);
  });
  it("visar Så funkar det med tre steg", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 2, name: "Så funkar det" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });
});
