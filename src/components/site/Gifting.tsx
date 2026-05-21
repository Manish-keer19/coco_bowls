import { motion } from "framer-motion";
import { Gift, Building2, HeartHandshake, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./Section";
import gift from "@/assets/cat-gift.jpg";

export function Gifting() {
  return (
    <section id="gifting" className="px-6 py-28 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1440px] grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Bulk gifting"
            title={<>Gifts that carry <em>a story.</em></>}
            desc="From corporate hampers to wedding favours, our gifting suite hand-curates every box — branded, wrapped, and shipped from our atelier to your guests."
          />

          <div className="space-y-3">
            {[
              { i: <Building2 className="h-4 w-4" />, t: "Corporate gifting", d: "Branded boxes for 50 – 50,000 recipients" },
              { i: <HeartHandshake className="h-4 w-4" />, t: "Wedding & events", d: "Curated favours with custom note cards" },
              { i: <Gift className="h-4 w-4" />, t: "Cafés & restaurants", d: "Signature welcome gifts for guests" },
            ].map((r, i) => (
              <motion.div
                key={r.t}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex items-start gap-4 rounded-xl border border-border/70 bg-card p-5 transition hover:border-coco/50 hover:shadow-[0_10px_30px_-12px_rgba(60,30,10,.18)]"
              >
                <div className="grid h-10 w-10 place-items-center rounded-full bg-sand text-coco-dark">{r.i}</div>
                <div>
                  <h4 className="font-display text-xl">{r.t}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{r.d}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <a href="#wholesale" className="mt-10 inline-flex items-center gap-3 rounded-full bg-coco-dark px-7 py-4 text-[12px] uppercase tracking-[0.2em] text-cream transition hover:bg-coco">
            Request gifting catalogue <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-7"
        >
          <div className="relative overflow-hidden rounded-2xl">
            <img src={gift} alt="Coconut bowl gift set" loading="lazy" className="h-[640px] w-full object-cover" />
            <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-cream/85 p-6 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-coco/80">Signature gifting box</p>
                  <h4 className="mt-2 font-display text-2xl">The Coco Bowls — Twin Set</h4>
                </div>
                <span className="font-display text-2xl">€46</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
