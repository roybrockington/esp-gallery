import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <section>1. Hero</section>
        <section>2. Intro</section>
        <section>3. Three Tiers (Signatur / Kuratiert / Unikat)</section>
        <section>4. Gallery</section>
        <section>5. About ESP ("Die Manufaktur")</section>
        <section>6. Closing / CTA</section>
        <section>7. Contact / Footer</section>
      </main>
    </div>
  );
}
