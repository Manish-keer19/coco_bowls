import { motion } from "framer-motion";
import { Eye, Plus, Star } from "lucide-react";
import { SectionHeading } from "./Section";
import bowls from "@/assets/cat-bowls.jpg";
import cups from "@/assets/cat-cups.jpg";
import spoons from "@/assets/cat-spoons.jpg";
import gift from "@/assets/cat-gift.jpg";
import g5 from "@/assets/gallery5.jpg";
import g3 from "@/assets/gallery3.jpg";
import g4 from "@/assets/gallery4.jpg";
import g2 from "@/assets/gallery2.jpg";

type Product = {
  name: string;
  tag?: string;
  price: string;
  was?: string;
  img: string;
  rating: number;
};

const featured: Product[] = [
  { name: "Smoothie Bowl — Natural", tag: "Bestseller", price: "€18", img: bowls, rating: 4.9 },
  { name: "Espresso Coco Cup", tag: "New", price: "€14", img: cups, rating: 4.8 },
  { name: "Hand-carved Spoon Set", price: "€22", was: "€28", img: spoons, rating: 4.9 },
  { name: "Coco Gifting Duo", tag: "Gift", price: "€46", img: gift, rating: 5.0 },
];

const best: Product[] = [
  { name: "Stacking Bowl Trio", price: "€54", img: g5, rating: 4.9, tag: "Trending" },
  { name: "Botanical Decor Bowl", price: "€32", img: g3, rating: 4.8 },
  { name: "Artisan Serving Bowl", price: "€38", img: g4, rating: 4.9 },
  { name: "Sculpted Decor Piece", price: "€44", img: g2, rating: 4.7, tag: "Limited" },
];

function Card({ p, i }: { p: Product; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-secondary">
        <img
          src={p.img}
          alt={p.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
        />
        {p.tag && (
          <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-coco-dark backdrop-blur">
            {p.tag}
          </span>
        )}
        <div className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between gap-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <button className="flex flex-1 items-center justify-center gap-2 rounded-full bg-coco-dark/95 px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-cream backdrop-blur transition hover:bg-coco-dark">
            <Plus className="h-3.5 w-3.5" /> Add to cart
          </button>
          <button aria-label="Quick view" className="grid h-11 w-11 place-items-center rounded-full bg-cream/95 text-coco-dark transition hover:bg-gold">
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl leading-snug">{p.name}</h3>
          <div className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <Star className="h-3 w-3 fill-coco text-coco" /> {p.rating} · 200+ reviews
          </div>
        </div>
        <div className="text-right">
          <div className="font-display text-xl">{p.price}</div>
          {p.was && <div className="text-xs text-muted-foreground line-through">{p.was}</div>}
        </div>
      </div>
    </motion.div>
  );
}

export function Featured() {
  return (
    <section className="bg-cream px-6 py-28 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          eyebrow="Featured products"
          title={<>The pieces our <em>community</em> reaches for.</>}
          desc="Curated favourites from our atelier — small batch, food-safe, and built to last a lifetime of mornings."
        />
        <div className="grid grid-cols-2 gap-6 md:gap-8 lg:grid-cols-4">
          {featured.map((p, i) => <Card key={p.name} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}

export function BestSellers() {
  return (
    <section className="bg-sand/40 px-6 py-28 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Best sellers"
            title={<>Quietly iconic. <em>Always restocked.</em></>}
          />
          <div className="mb-14 flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-coco">
            <span>From €14 – €120</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6 md:gap-8 lg:grid-cols-4">
          {best.map((p, i) => <Card key={p.name} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}
