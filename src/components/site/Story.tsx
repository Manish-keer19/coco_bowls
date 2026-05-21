import { motion } from "framer-motion";
import story from "@/assets/story.jpg";

export function Story() {
  return (
    <section id="story" className="px-6 py-28 lg:px-12 lg:py-36">
      <div className="mx-auto grid max-w-[1440px] items-center gap-16 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-2xl">
            <img src={story} alt="Artisan polishing a coconut bowl" loading="lazy" className="h-[680px] w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden h-44 w-44 rounded-full bg-coco-dark p-5 text-cream md:flex md:flex-col md:items-center md:justify-center">
            <span className="font-display text-4xl">12+</span>
            <span className="mt-1 text-center text-[10px] uppercase tracking-[0.25em] text-cream/70">artisan families partnered</span>
          </div>
        </motion.div>

        <div className="lg:col-span-6 lg:pl-10">
          <p className="mb-5 text-[11px] uppercase tracking-[0.35em] text-coco/80">— The Coco Bowls story</p>
          <h2 className="font-display text-4xl leading-[1.05] md:text-6xl">
            From discarded shell to <em>heirloom object.</em>
          </h2>
          <p className="mt-6 text-base text-muted-foreground md:text-lg">
            Every year, billions of coconut shells are burned across the tropics — releasing greenhouse gases that the world cannot afford. We began with a simple question: <em>what if waste could become a quiet kind of luxury?</em>
          </p>
          <p className="mt-4 text-base text-muted-foreground md:text-lg">
            We partner directly with artisans and farmers in Tamil Nadu, up-cycling shells into bowls, cups and tableware made with patience, fair-trade practice, and an obsession with detail.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border/70 pt-8">
            <Block n="01" t="Intentional design" d="Honest materials, quiet form." />
            <Block n="02" t="Quality first" d="Every piece, hand-finished." />
            <Block n="03" t="Always on your side" d="Service that keeps you loyal." />
          </div>
        </div>
      </div>
    </section>
  );
}

function Block({ n, t, d }: { n: string; t: string; d: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.3em] text-coco/60">{n}</div>
      <div className="mt-2 font-display text-xl">{t}</div>
      <div className="mt-1 text-xs text-muted-foreground">{d}</div>
    </div>
  );
}
