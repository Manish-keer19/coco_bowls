import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./Section";
import bowls from "@/assets/cat-bowls.jpg";
import cups from "@/assets/cat-cups.jpg";
import spoons from "@/assets/cat-spoons.jpg";
import gift from "@/assets/cat-gift.jpg";
import gallery5 from "@/assets/gallery5.jpg";
import gallery3 from "@/assets/gallery3.jpg";
import gallery2 from "@/assets/gallery2.jpg";

const categories = [
  { name: "Coconut Bowls", count: "24 pieces", img: bowls, span: "lg:col-span-4 lg:row-span-2" },
  { name: "Coconut Cups", count: "12 pieces", img: cups, span: "lg:col-span-2" },
  { name: "Spoons & Cutlery", count: "18 pieces", img: spoons, span: "lg:col-span-2" },
  { name: "Eco Gift Sets", count: "9 curated sets", img: gift, span: "lg:col-span-3" },
  { name: "Kitchen & Dining", count: "32 pieces", img: gallery5, span: "lg:col-span-3" },
  { name: "Shell Decor", count: "16 pieces", img: gallery2, span: "lg:col-span-2" },
  { name: "Home & Living", count: "21 pieces", img: gallery3, span: "lg:col-span-4" },
];

export function Categories() {
  return (
    <section id="collections" className="px-6 py-28 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Shop by collection"
            title={<>A quiet catalogue of <em>everyday objects.</em></>}
            desc="Each collection is small, considered, and made entirely from up-cycled coconut shells by artisans in southern India."
          />
          <a href="#" className="mb-14 inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-coco hover:text-foreground">
            View all collections <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid auto-rows-[220px] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6 lg:auto-rows-[260px]">
          {categories.map((c, i) => (
            <motion.a
              key={c.name}
              href="#"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-xl bg-secondary ${c.span}`}
            >
              <img
                src={c.img}
                alt={c.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coco-dark/85 via-coco-dark/10 to-transparent" />
              <div className="absolute inset-0 flex items-end justify-between p-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-cream/70">{c.count}</p>
                  <h3 className="mt-2 font-display text-2xl text-cream md:text-3xl">{c.name}</h3>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-full bg-cream text-coco-dark transition group-hover:bg-gold group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
