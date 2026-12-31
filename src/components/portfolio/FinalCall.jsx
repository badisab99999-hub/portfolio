import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import SectionLabel from "./SectionLabel";

export default function FinalCall({ onContact }) {
  return (
    <section id="contact" className="relative grid-bg flex min-h-screen items-center overflow-hidden px-6 py-28 md:px-10">
      <div className="absolute -top-1/4 left-1/2 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
      <div className="relative mx-auto w-full max-w-7xl text-center">
        <div className="flex justify-center">
          <SectionLabel index="05">The Final Call</SectionLabel>
        </div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-8 font-display font-bold leading-[0.95] tracking-tight"
          style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}
        >
          Let&rsquo;s build the
          <br />
          <span className="text-primary">future</span>.
        </motion.h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          Open to entry-level roles, internships and collaborative learning. If you&rsquo;re building something meaningful, let&rsquo;s talk.
        </p>
        <div className="mt-10 flex justify-center">
          <button
            onClick={onContact}
            className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-base font-medium text-primary-foreground glow-primary transition-all hover:scale-[1.03]"
          >
            Initiate Contact <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
        <div className="mt-16 flex flex-wrap justify-center gap-x-10 gap-y-4 mono-label">
          <a href="mailto:badisab99999@gmail.com" className="flex items-center gap-2 transition-colors hover:text-primary">
            <Mail className="h-3.5 w-3.5" /> badisab99999@gmail.com
          </a>
          <a href="tel:+918247520636" className="flex items-center gap-2 transition-colors hover:text-primary">
            <Phone className="h-3.5 w-3.5" /> +91 82475 20636
          </a>
          <span className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" /> Palnadu, AP
          </span>
        </div>
      </div>
    </section>
  );
}
