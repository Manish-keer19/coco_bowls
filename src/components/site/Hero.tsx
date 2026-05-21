import { motion } from "framer-motion";
import { ArrowUpRight, Leaf, Globe2, Award } from "lucide-react";
import hero from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-coco-dark pt-[95px]">
      <motion.img
        src={hero}
        alt="Handcrafted coconut shell bowls in soft natural light "
        width={1920}
        height={1080}
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-coco-dark/55 via-coco-dark/25 to-coco-dark/85" />
      <div className="absolute inset-0 grain opacity-40 mix-blend-overlay" />

      {/* Top floating badges */}
      <div className="absolute left-0 right-0 top-[66px] z-10 mx-auto flex max-w-[1440px] items-center justify-between px-6 text-[11px] uppercase tracking-[0.25em] text-cream/70 lg:px-12">
        <motion.span
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="hidden lg:block"
        >
          — Est. Tamil Nadu, India
        </motion.span>
        <motion.span
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="hidden lg:block"
        >
          Shipping to 40+ countries
        </motion.span>
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-20 pt-[66px] lg:px-12 lg:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-[11px] uppercase tracking-[0.35em] text-cream/70"
        >
          Sustainable · Handcrafted · Export Grade
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display max-w-5xl text-[44px] leading-[1.02] text-cream md:text-[72px] lg:text-[92px]"
        >
          Handcrafted coconut shell <em className="text-gold/90">objects</em>
          <br className="hidden md:block" /> for modern living.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.9 }}
          className="mt-8 max-w-xl text-base text-cream/75 md:text-lg"
        >
          Premium eco-friendly bowls, cups and tableware — designed in India, loved in homes, cafés
          and gifting suites across the world.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="#collections"
            className="group inline-flex items-center gap-3 rounded-full bg-cream px-7 py-4 text-[12px] uppercase tracking-[0.2em] text-coco-dark transition hover:bg-gold"
          >
            Shop Collection
            <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
          </a>
          <a
            href="#wholesale"
            className="inline-flex items-center gap-3 rounded-full border border-cream/30 px-7 py-4 text-[12px] uppercase tracking-[0.2em] text-cream backdrop-blur-md transition hover:bg-cream/10"
          >
            Wholesale Orders
          </a>
          <a
            href="#gifting"
            className="inline-flex items-center gap-3 rounded-full px-7 py-4 text-[12px] uppercase tracking-[0.2em] text-cream/80 transition hover:text-cream"
          >
            Bulk Inquiry →
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 1 }}
          className="mt-16 grid grid-cols-3 gap-6 border-t border-cream/15 pt-8 text-cream/85 md:max-w-2xl"
        >
          <Stat icon={<Leaf className="h-4 w-4" />} k="100%" v="Natural shell" />
          <Stat icon={<Globe2 className="h-4 w-4" />} k="40+" v="Export markets" />
          <Stat icon={<Award className="h-4 w-4" />} k="Fair-trade" v="Artisan made" />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ icon, k, v }: { icon: React.ReactNode; k: string; v: string }) {
  return (
    <div>
      <div className="mb-2 inline-flex items-center gap-2 text-cream/60">{icon}</div>
      <div className="font-display text-2xl md:text-3xl">{k}</div>
      <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-cream/55">{v}</div>
    </div>
  );
}
