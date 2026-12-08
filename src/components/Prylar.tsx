// Steg 5 · En lista från data: map + key, och tidig return när listan är tom.
// UPPGIFT:
//   - Är prylar tom? Returnera <p>Inga prylar än.</p> direkt (early return)
//   - Annars: <section id="prylar" aria-labelledby="prylar-rubrik"> med <h2 id="prylar-rubrik">Prylar att låna</h2>
//     och en <div className="prylar"> som innehåller ett <PrylKort> per pryl. Glöm inte key={pryl.id}
import type { Pryl } from "../types.ts";

type PrylarProps = {
  prylar: Pryl[];
};

export default function Prylar({ prylar }: PrylarProps) {
  void prylar;
  return <div>Prylar kommer här</div>;
}
