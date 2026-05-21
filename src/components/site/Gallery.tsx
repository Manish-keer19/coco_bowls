import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { SectionHeading } from "./Section";
import g1 from "@/assets/gallery1.jpg";
import g2 from "@/assets/gallery2.jpg";
import g3 from "@/assets/gallery3.jpg";
import g4 from "@/assets/gallery4.jpg";
import g5 from "@/assets/gallery5.jpg";
import hero from "@/assets/hero.jpg";

const tiles = [
  { img: g1, span: "row-span-2" },
  { img: g2, span: "" },
  { img: g3, span: "row-span-2" },
  { img: g4, span: "" },
  { img: hero, span: "" },
  { img: g5, span: "row-span-2" },
];

export function Gallery() {
  return (
    <section className="px-6 py-28 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="@thecocobowls"
            title={<>Lived in. <em>Tagged worldwide.</em></>}
            desc="Our community of homes, cafés and creators bringing the bowls into daily ritual."
          />
          <a href="https://www.instagram.com/thecocobowls" className="mb-14 inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-coco hover:text-foreground">
            <Camera className="h-4 w-4" /> Follow on Instagram
          </a>
        </div>

        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 md:grid-cols-3 md:auto-rows-[220px] lg:grid-cols-6 lg:auto-rows-[240px]">
          {tiles.map((t, i) => (
            <motion.a
              key={i}
              href="#"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className={`group relative overflow-hidden rounded-xl bg-secondary ${t.span}`}
            >
              <img src={t.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
              <div className="absolute inset-0 flex items-center justify-center bg-coco-dark/0 opacity-0 transition group-hover:bg-coco-dark/40 group-hover:opacity-100">
                <Camera className="h-6 w-6 text-cream" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
