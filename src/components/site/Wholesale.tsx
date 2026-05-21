import { motion } from "framer-motion";
import { Ship, Boxes, Globe2, ShieldCheck } from "lucide-react";
import wholesale from "@/assets/wholesale.jpg";

const markets = [
  "Germany", "France", "Netherlands", "Sweden", "Denmark",
  "United Kingdom", "Italy", "Spain", "USA", "Canada",
  "Australia", "UAE", "Japan", "Singapore",
];

export function Wholesale() {
  return (
    <section id="wholesale" className="relative overflow-hidden bg-coco-dark px-6 py-28 text-cream lg:px-12 lg:py-36">
      <div className="absolute inset-0 grain opacity-30" />
      <div className="relative mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="mb-5 text-[11px] uppercase tracking-[0.35em] text-cream/60">— Wholesale & export</p>
          <h2 className="font-display text-4xl leading-[1.05] md:text-6xl">
            A global supply line, <em className="text-gold">crafted by hand.</em>
          </h2>
          <p className="mt-6 max-w-lg text-cream/75">
            We partner with importers, retailers, cafés and lifestyle brands in 40+ countries. Reliable MOQs, sea & air logistics, and full export documentation — handled end-to-end.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-cream/15 bg-cream/10">
            {[
              { i: <Boxes className="h-4 w-4" />, k: "MOQ from 100", v: "Mix & match SKUs" },
              { i: <Ship className="h-4 w-4" />, k: "FOB / CIF", v: "Sea & air freight" },
              { i: <Globe2 className="h-4 w-4" />, k: "40+ countries", v: "Active export markets" },
              { i: <ShieldCheck className="h-4 w-4" />, k: "Quality assured", v: "Pre-shipment inspection" },
            ].map((c) => (
              <div key={c.k} className="bg-coco-dark p-6">
                <div className="mb-3 text-cream/60">{c.i}</div>
                <div className="font-display text-2xl">{c.k}</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-cream/55">{c.v}</div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-cream/55">Currently shipping to</p>
            <div className="flex flex-wrap gap-2">
              {markets.map((m) => (
                <span key={m} className="rounded-full border border-cream/20 px-4 py-1.5 text-xs text-cream/80">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Inquiry form card */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9 }}
          onSubmit={(e) => e.preventDefault()}
          className="relative overflow-hidden rounded-2xl border border-cream/15 bg-cream/[0.04] p-8 backdrop-blur-xl lg:col-span-6 lg:p-10"
        >
          <img src={wholesale} alt="Export packaging" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-15" />
          <div className="relative">
            <h3 className="font-display text-3xl">Export inquiry</h3>
            <p className="mt-2 text-sm text-cream/65">Tell us about your market. We'll respond within 24 hours.</p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Input label="Full name" />
              <Input label="Company" />
              <Input label="Email" type="email" />
              <Input label="Country" />
              <Input label="Estimated quantity" placeholder="e.g. 1,500 units" />
              <Input label="Channel" placeholder="Retail · Cafés · Gifting" />
            </div>
            <div className="mt-4">
              <label className="text-[11px] uppercase tracking-[0.25em] text-cream/60">Message</label>
              <textarea rows={3} className="mt-2 w-full rounded-lg border border-cream/15 bg-transparent p-4 text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none" placeholder="Briefly describe your project…" />
            </div>

            <button className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-cream px-7 py-4 text-[12px] uppercase tracking-[0.2em] text-coco-dark transition hover:bg-gold">
              Send inquiry
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function Input({ label, type = "text", placeholder }: { label: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="text-[11px] uppercase tracking-[0.25em] text-cream/60">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full border-b border-cream/20 bg-transparent py-3 text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none"
      />
    </div>
  );
}
