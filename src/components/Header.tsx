// Steg 2 · Din första komponent: en funktion som returnerar JSX.
// Namnet MÅSTE börja med stor bokstav (Header), annars tror React att det är en vanlig HTML-tagg.
export default function Header() {
  return (
    // <header> är ett semantiskt element: skärmläsare förstår att det är sidans topp.
    // className (inte class!) eftersom "class" redan är ett ord i JavaScript.
    <header className="header">
      <div>
        <h1>Prylbanken</h1>
        <p className="header__slogan">Låna prylar av dina grannar</p>
      </div>
      {/* aria-label ger menyn ett namn som skärmläsare kan läsa upp */}
      <nav aria-label="Huvudmeny">
        <a href="#start">Start</a>
        <a href="#prylar">Prylar</a>
        <a href="#om-oss">Om oss</a>
      </nav>
    </header>
  );
}
