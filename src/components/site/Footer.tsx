import { Camera, Share2, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-coco-dark text-cream">
      {/* Newsletter */}
      <div className="border-b border-cream/10 px-6 py-20 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="mb-5 text-[11px] uppercase tracking-[0.35em] text-cream/55">— Join the community</p>
            <h3 className="font-display text-4xl leading-[1.05] md:text-6xl">
              Slow letters, <em className="text-gold">new arrivals,</em> exclusive offers.
            </h3>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="flex w-full items-center gap-2 border-b border-cream/20 pb-3">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-transparent py-3 text-cream placeholder:text-cream/40 focus:outline-none"
            />
            <button className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-coco-dark transition hover:bg-gold">
              Subscribe <ArrowUpRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Links */}
      <div className="px-6 py-16 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="font-display text-3xl">
              THE COCO <em className="text-gold">BOWLS</em>
            </div>
            <p className="mt-5 max-w-sm text-sm text-cream/65">
              Handcrafted, up-cycled coconut shell objects from Tamil Nadu — shipped to 40+ countries.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <a href="https://www.instagram.com/thecocobowls" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 transition hover:bg-cream hover:text-coco-dark">
                <Camera className="h-4 w-4" />
              </a>
              <a href="https://www.facebook.com/share/1CPiZyjZWJ/" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 transition hover:bg-cream hover:text-coco-dark">
                <Share2 className="h-4 w-4" />
              </a>
            </div>
          </div>

          <FCol title="Shop" links={["All collections", "Bowls", "Cups", "Spoons", "Gift sets"]} />
          <FCol title="Trade" links={["Wholesale", "Bulk gifting", "Export inquiries", "Catalogue"]} />
          <FCol title="Care" links={["Shipping", "Returns", "Care guide", "Contact"]} />
          <FCol title="House" links={["Our story", "Sustainability", "Journal", "Press"]} />
        </div>

        <div className="mx-auto mt-16 flex max-w-[1440px] flex-col gap-4 border-t border-cream/10 pt-8 text-[11px] uppercase tracking-[0.25em] text-cream/50 md:flex-row md:items-center md:justify-between">
          <span>© 2026 The Coco Bowls · Tamil Nadu, India</span>
          <div className="flex flex-wrap gap-5">
            <span>Carbon-neutral shipping</span>
            <span>Fair-trade partner</span>
            <span>Plastic-free packaging</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="lg:col-span-2">
      <p className="mb-5 text-[11px] uppercase tracking-[0.3em] text-cream/55">{title}</p>
      <ul className="space-y-3 text-sm text-cream/80">
        {links.map((l) => (
          <li key={l}><a href="#" className="transition hover:text-cream">{l}</a></li>
        ))}
      </ul>
    </div>
  );
}
