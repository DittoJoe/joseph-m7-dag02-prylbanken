// Steg 7 · App sätter ihop allt.
// UPPGIFT: Returnera <Layout> som innehåller
//   - <Prylar prylar={prylar} />
//   - <Card rubrik="Så funkar det"> med en <ol> och tre <li>:
//       "Hitta en pryl hos en granne." / "Tryck på Låna." / "Hämta, använd och lämna tillbaka."
// Tips: importera Layout, Prylar, Card och prylar (från ./data/prylar.ts).
import Layout from "./components/Layout";
import Prylar from "./components/Prylar";
import Card from "./components/Card";
import { prylar } from "./data/prylar";

export default function App() {
  return (
    <Layout>
      <Prylar prylar={prylar} />
      <Card rubrik="Så funkar det">
        <ol>
          <li>Hitta en pryl hos en granne.</li>
          <li>Tryck på Låna.</li>
          <li>Hämta, använd och lämna tillbaka.</li>
        </ol>
      </Card>
    </Layout>
  );
}
