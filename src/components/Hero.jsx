const WORDS = ['Hoodies', 'Cargos', 'Tees', 'Puffers', 'Joggers', 'Graphics', 'Layers', 'Everyday'];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-24">
        <p className="mb-4 max-w-sm text-sm text-mute sm:text-base">
          New season streetwear for Men, Women and Kids. Delivered across Pakistan.
        </p>
        <h1 className="font-display text-[22vw] font-bold uppercase leading-[0.85] tracking-tight sm:text-[15vw] lg:text-[12rem]">
          Style
          <br />
          <span className="outline-text">Clothes</span>
        </h1>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#shop"
            className="bg-cobalt px-8 py-4 font-display text-lg font-semibold uppercase tracking-wider text-white transition hover:bg-cobalt-dark"
          >
            Shop the drop
          </a>
          <span className="text-sm text-mute">Order in minutes. Confirm on WhatsApp.</span>
        </div>
      </div>

      <div className="overflow-hidden border-t border-line bg-panel py-3" aria-hidden="true">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...WORDS, ...WORDS, ...WORDS, ...WORDS].map((w, i) => (
            <span key={i} className="px-6 font-display text-xl font-semibold uppercase tracking-widest text-mute">
              {w}
              <span className="pl-12 text-cobalt">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
