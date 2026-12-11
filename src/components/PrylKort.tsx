// Steg 4 · Kortet får riktig data via props: ett objekt av typen Pryl.
// UPPGIFT: Bygg <article className={styles.kort}> med:
//   - <div className={styles.bild} aria-hidden="true"> med pryl.emoji
//   - <h3> med pryl.namn
//   - <p className={styles.kategori}> med pryl.kategori
//   - <p className={styles.agare}> med texten "Ägare: " och pryl.agare
//   - <p className={styles.pris}> med formatPris(pryl.prisPerDag) och texten " per dag"
//   - <StatusBadge ledig={pryl.ledig} />
//   - <Button disabled={!pryl.ledig}>Låna</Button>
import type { Pryl } from "../types.ts";
import { formatPris } from "../utils/format.ts";
import StatusBadge from "./StatusBadge.tsx"
import Button from "./Button.tsx"

type PrylKortProps = {
  pryl: Pryl;
};

export default function PrylKort({ pryl }: PrylKortProps) {
  void pryl;
  return (
    <article>
      <div></div>
      <h3>{pryl.namn}</h3>
      <p>{pryl.kategori}</p>
      <p>Ägare: {pryl.agare}</p>
      <p>{formatPris(pryl.prisPerDag)} per dag</p>
      <StatusBadge ledig={pryl.ledig} />
      <Button disabled={!pryl.ledig}>Låna</Button>
    </article>
  )
}
