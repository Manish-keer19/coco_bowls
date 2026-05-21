import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "./Section";

const reviews = [
  { n: "Léa M.", c: "Paris, France", t: "These bowls have replaced everything ceramic on our table. The finish is exquisite and the story behind them is everything." },
  { n: "Anders K.", c: "Copenhagen, DK", t: "We bought a set of 80 as wedding favours. Beautifully packed, perfectly on time, every guest loved them." },
  { n: "Sofía R.", c: "Madrid, ES", t: "Our café uses the smoothie bowls daily. Six months in, they look better than the day they arrived." },
  { n: "Hannah P.", c: "Berlin, DE", t: "The most beautiful, intentional object I own. You can feel the craft in every curve." },
];

export function Reviews() {
  return (
    <section className="bg-sand/40 px-6 py-28 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          eyebrow="From our community"
          title={<>Loved in <em>homes & cafés</em> worldwide.</>}
          align="center"
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.n}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="relative overflow-hidden rounded-2xl border border-border/70 bg-cream/70 p-7 backdrop-blur-md"
            >
              <Quote className="h-6 w-6 text-coco/40" />
              <div className="mt-4 flex gap-0.5 text-coco">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-3.5 w-3.5 fill-coco" />
                ))}
              </div>
              <blockquote className="mt-4 text-[15px] leading-relaxed text-foreground/85">"{r.t}"</blockquote>
              <figcaption className="mt-6 border-t border-border/70 pt-4">
                <div className="font-display text-lg">{r.n}</div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{r.c}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
