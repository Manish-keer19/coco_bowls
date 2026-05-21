import { motion } from "framer-motion";

const press = [
  "VOGUE LIVING", "ELLE DECOR", "KINFOLK", "MONOCLE",
  "CONDÉ NAST", "ARCHITECTURAL DIGEST", "THE FINANCIAL TIMES", "WALLPAPER*",
];

export function Press() {
  return (
    <section className="border-y border-border/70 bg-cream/60 px-6 py-20 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <p className="mb-10 text-center text-[11px] uppercase tracking-[0.35em] text-coco/80">
          — As featured in
        </p>
        <div className="grid grid-cols-2 gap-x-10 gap-y-8 md:grid-cols-4 lg:grid-cols-8">
          {press.map((p, i) => (
            <motion.span
              key={p}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
              className="font-display text-center text-base tracking-[0.1em] text-coco-dark/70"
            >
              {p}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
