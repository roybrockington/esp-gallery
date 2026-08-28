import SmartImage from "@/components/SmartImage";
import Reveal from "@/components/Reveal";
import GalleryLightbox, { type GalleryItem } from "@/components/GalleryLightbox";
import { hasAsset } from "@/lib/assets";

// Fill in once the client provides them (see README §7 / §3 asset checklist).
const PHONE = "+49 30 707 130 145";
const EMAIL = "b.klempel@sound-service.eu";

const GALLERY_COUNT = 8;

export default function Home() {
  const galleryItems: GalleryItem[] = Array.from({ length: GALLERY_COUNT }, (_, i) => {
    const n = String(i + 1).padStart(2, "0");
    const src = `gallery-${n}.jpg`;
    return { src, alt: `ESP Gitarre im Ambiente, Foto ${n}`, available: hasAsset(src) };
  });

  return (
    <div className="flex flex-1 flex-col">
      {/* 1. HERO */}
      <header className="relative flex h-screen min-h-[640px] w-full flex-col items-center justify-between overflow-hidden">
        <SmartImage
          src="hero-loft-snakebyte.jpg"
          alt="ESP Snakebyte Gitarre in einem New Yorker Loft"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />

        <div className="relative z-10 pt-10">
          <SmartImage
            src="logo.webp"
            alt="ESP Gallery Guitars"
            width={220}
            height={95}
            className="h-10 w-auto brightness-0 invert sm:h-12"
            priority
          />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-8 px-6 pb-24 text-center">
          <h1 className="font-serif text-4xl font-medium tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Etwas, das nicht jeder haben kann.
          </h1>
          <a
            href="#contact"
            className="border border-foreground/70 px-8 py-3 text-sm uppercase tracking-widest text-foreground transition hover:border-foreground hover:bg-foreground hover:text-background"
          >
            Kostenlose Beratung anfragen
          </a>
        </div>
      </header>

      {/* 2. INTRO */}
      <section className="px-6 py-28 sm:py-36">
        <Reveal className="mx-auto flex max-w-xl flex-col gap-10 text-center">
          <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
            Es gibt Dinge, die man besitzt, weil sie nützlich sind. Und Dinge, die man besitzt, weil sie einen
            heraushebt.
          </p>
          <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
            Eine ESP gehört zur zweiten Art. Handgefertigt in Japan, in einer Seltenheit, die sich nicht an ihrem
            Nutzen misst.
          </p>
          <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
            Sie zieht Blicke auf sich. Und auf den, dem sie gehört.
          </p>
        </Reveal>
      </section>

      {/* 3. THREE TIERS */}
      <section className="px-6 py-28 sm:py-36">
        <Reveal>
          <h2 className="mb-16 text-center font-serif text-3xl font-medium tracking-tight sm:text-4xl">
            Drei Wege zu Ihrer Gitarre
          </h2>
        </Reveal>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-8">
          {[
            {
              src: "tier-signatur.jpg",
              heading: "Signatur",
              text: "Die Modelle, die Legenden gespielt haben. Wer eine besitzt, teilt etwas mit den Größten ihres Fachs.",
            },
            {
              src: "tier-kuratiert.jpg",
              heading: "Kuratiert",
              text: "Nach Ihren Vorstellungen gebaut – ein Stück, das es so nur ein einziges Mal gibt. Ihres.",
            },
            {
              src: "tier-unikat.jpg",
              heading: "Unikat",
              text: "Ein einziges Exemplar auf der Welt. Danach nie wieder.",
            },
          ].map((tier, i) => (
            <Reveal key={tier.src} delay={i * 120} className="flex flex-col gap-6">
              <div className="relative aspect-[4/5] w-full">
                <SmartImage
                  src={tier.src}
                  alt={tier.heading}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-2 text-center">
                <h3 className="font-serif text-xl tracking-tight">{tier.heading}</h3>
                <p className="text-sm leading-relaxed text-muted">{tier.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. GALLERY */}
      <section className="px-6 py-28 sm:py-36">
        <Reveal className="mb-16 flex flex-col items-center gap-3 text-center">
          <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
            Jede Gitarre erzählt eine Geschichte
          </h2>
          <p className="text-sm tracking-wide text-muted">Fotografiert dort, wo sie hingehören.</p>
        </Reveal>

        <div className="mx-auto max-w-6xl">
          <GalleryLightbox items={galleryItems} />
        </div>
      </section>

      {/* 5. ABOUT ESP */}
      <section className="bg-surface px-6 py-28 sm:py-36">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
          <Reveal className="flex flex-col gap-6">
            <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">Die Manufaktur</h2>
            <p className="leading-relaxed text-foreground/90">
              Seit den 1980er-Jahren baut ESP in Japan Instrumente für Gitarristen, die keine Kompromisse kennen. Die
              Modelle entstehen im ESP Custom Shop – von Hand, in kleinen Stückzahlen, für die anspruchsvollsten
              Spieler der Welt.
            </p>
            <p className="leading-relaxed text-foreground/90">
              Zu ihnen gehören James Hetfield und Kirk Hammett von Metallica, die seit Jahrzehnten auf ESP vertrauen.
              Ihre Signaturmodelle werden nach ihren exakten Vorgaben gefertigt – dieselbe Handarbeit, die in jedem
              Stück steckt, das bei uns steht.
            </p>
          </Reveal>
          <Reveal delay={120} className="relative aspect-[4/3] w-full">
            <SmartImage
              src="esp-manufaktur.jpg"
              alt="ESP Signatur-Gitarre, Detailaufnahme"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* 6. CLOSING / CTA */}
      <section className="px-6 py-28 sm:py-36">
        <Reveal className="mx-auto flex max-w-xl flex-col items-center gap-10 text-center">
          <div className="flex flex-col gap-4">
            <p className="text-xl leading-relaxed sm:text-2xl">
              Diese Stücke sind selten – und für einen kleinen Kreis bestimmt.
            </p>
            <p className="leading-relaxed text-muted">
              In einem persönlichen Gespräch finden wir das eine, das zu Ihnen gehört. Kostenlos, unverbindlich,
              diskret.
            </p>
          </div>
          <a
            href="#contact"
            className="border border-foreground/70 px-8 py-3 text-sm uppercase tracking-widest text-foreground transition hover:border-foreground hover:bg-foreground hover:text-background"
          >
            Beratung buchen
          </a>
        </Reveal>
      </section>

      {/* 7. CONTACT / FOOTER */}
      <footer id="contact" className="scroll-mt-6 bg-surface px-6 py-20">
        <Reveal className="mx-auto flex max-w-xl flex-col items-center gap-3 text-center">
          <p className="font-serif text-xl tracking-tight">Ben Klempel</p>
          <p className="text-foreground/90">
            {PHONE ? (
              <a href={`tel:${PHONE}`} className="hover:text-foreground">
                {PHONE}
              </a>
            ) : (
              <span className="text-muted">[Telefon]</span>
            )}
            {" · "}
            {EMAIL ? (
              <a href={`mailto:${EMAIL}`} className="hover:text-foreground">
                {EMAIL}
              </a>
            ) : (
              <span className="text-muted">b.klempel@sound-service.eu</span>
            )}
          </p>
          <p className="text-sm text-muted">Auf Wunsch persönliche Vorführung.</p>

          <div className="mt-10 flex items-center gap-4 text-xs uppercase tracking-widest text-muted">
            <a href="#" className="hover:text-foreground">
              Impressum
            </a>
            <span aria-hidden="true">·</span>
            <a href="#" className="hover:text-foreground">
              Datenschutzerklärung
            </a>
          </div>
        </Reveal>
      </footer>
    </div>
  );
}
