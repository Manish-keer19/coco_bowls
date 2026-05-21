import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "./Section";

const faqs = [
  { q: "Are the bowls food-safe and durable?", a: "Yes. Each piece is sanded, polished and finished with food-safe coconut oil. They handle hot and cold foods, and last for years with simple hand-washing." },
  { q: "Do you ship internationally?", a: "We ship to 40+ countries via express courier. Wholesale orders ship by sea or air with full export documentation." },
  { q: "What is the minimum order for wholesale?", a: "MOQ starts at 100 units across mixed SKUs. We work with retailers, cafés, hotels and gifting companies of all sizes." },
  { q: "Can I customise packaging or branding?", a: "Absolutely. Our gifting suite offers custom boxes, note cards, ribbons and engraved branding from 50 units upwards." },
  { q: "How should I care for my bowl?", a: "Hand wash with mild soap and warm water. Avoid the dishwasher and microwave. A light rub with coconut oil every few weeks keeps the finish rich." },
  { q: "Are you certified sustainable?", a: "All shells are up-cycled — taken from waste streams that would otherwise be burned. We partner under fair-trade principles with rural artisans in Tamil Nadu." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-cream px-6 py-28 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeading
          eyebrow="Frequently asked"
          title={<>Everything you need to <em>know.</em></>}
          align="center"
        />

        <div className="mt-6 divide-y divide-border/70 border-y border-border/70">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-7 text-left"
                >
                  <span className="font-display text-xl md:text-2xl">{f.q}</span>
                  <Plus className={`h-5 w-5 shrink-0 text-coco transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 pr-10 text-muted-foreground">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
