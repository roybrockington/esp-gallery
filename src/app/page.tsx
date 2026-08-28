import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center">
      <header className="flex flex-col gap-5">
        <h1>ESP Gallery Guitars</h1>

        <p>Etwas, das nicht jeder haben kann.</p>

        <button className="bg-black px-4 py-2 text-white">Kostenlose Beratung anfragen</button>

      </header>
      <section>2. Intro</section>
      <section>3. Three Tiers (Signatur / Kuratiert / Unikat)</section>
      <section>4. Gallery</section>
      <section>5. About ESP ("Die Manufaktur")</section>
      <section>6. Closing / CTA</section>
      <section>7. Contact / Footer</section>
    </div >
  );
}
