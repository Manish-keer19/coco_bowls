import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import s1 from "@/assets/spotlight1.jpg";
import s2 from "@/assets/spotlight2.jpg";

export function Spotlight() {
  return (
    <section className="bg-coco-dark text-cream">
      {/* Spotlight 1 — dark cinematic */}
      <div className="grid lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[60vh] lg:col-span-7 lg:h-[88vh]"
        >
          <img src={s1} alt="Pitaya bowl in coconut shell" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </motion.div>
        <div className="flex items-center px-6 py-20 lg:col-span-5 lg:px-16">
          <div className="max-w-md">
            <p className="mb-5 text-[11px] uppercase tracking-[0.35em] text-cream/60">— Product spotlight 01</p>
            <h3 className="font-display text-4xl leading-[1.05] md:text-6xl">
              The Signature <em className="text-gold">Smoothie Bowl.</em>
            </h3>
            <p className="mt-6 text-cream/75">
              Polished to a soft sheen, finished with food-safe coconut oil, and
              sized for the perfect morning ritual. No two pieces are identical —
              each carries the grain of a single shell.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-cream/15 pt-8 text-cream/85">
              <div>
                <div className="font-display text-3xl">€18</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-cream/55">Single bowl</div>
              </div>
              <div>
                <div className="font-display text-3xl">€48</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-cream/55">Set of three</div>
              </div>
            </div>
            <a href="#" className="mt-10 inline-flex items-center gap-3 rounded-full bg-cream px-7 py-4 text-[12px] uppercase tracking-[0.2em] text-coco-dark hover:bg-gold transition">
              Shop the bowl <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Spotlight 2 — lifestyle */}
      <div className="grid lg:grid-cols-12">
        <div className="order-2 flex items-center px-6 py-20 lg:order-1 lg:col-span-5 lg:px-16">
          <div className="max-w-md">
            <p className="mb-5 text-[11px] uppercase tracking-[0.35em] text-cream/60">— Product spotlight 02</p>
            <h3 className="font-display text-4xl leading-[1.05] md:text-6xl">
              An <em className="text-gold">heirloom table,</em> made from waste.
            </h3>
            <p className="mt-6 text-cream/75">
              Our tableware sets bring a quiet, earthy warmth to slow dinners.
              Built from shells that would otherwise be burned, they carry a
              second life — and a lighter footprint.
            </p>
            <a href="#" className="mt-10 inline-flex items-center gap-3 rounded-full border border-cream/30 px-7 py-4 text-[12px] uppercase tracking-[0.2em] text-cream hover:bg-cream/10 transition">
              Explore tableware <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 relative h-[60vh] lg:order-2 lg:col-span-7 lg:h-[88vh]"
        >
          <img src={s2} alt="Scandinavian table with coconut bowls" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
}
