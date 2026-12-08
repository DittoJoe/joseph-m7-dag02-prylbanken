// Steg 6 · Layout = sidans ram.
// UPPGIFT: Returnera ett fragment med <Header />, <main id="start"> som innehåller children, och <Footer />.
import type { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  void children;
  return <div>Layout kommer här</div>;
}
