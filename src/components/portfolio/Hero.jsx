import { motion } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Mail, MapPin } from "lucide-react";

const HERO_IMG = "https://media.base44.com/images/public/6a9e5a1ae07ff226a3b804c6/400d41407_generated_db4d07fe.jpg";

function MagneticButton({ children, onClick, variant = "primary" }) {
  const ref = useRef(null);
  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  const base =
    "relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-[transform,box-shadow,colors] duration-300 will-change-transform";
  const styles =
    variant === "primary"
      ? "bg-primary text-primary-foreground glow-primary"
      : "glass text-foreground hover:border-primary/50";
  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={onClick}
      className={`${base} ${styles}`}
    >
      {children}
    </button>
  );
}

export default function Hero({ onContact }) {
  return (
    <section id="identity" className="relative min-h-screen w-full overflow-hidden grid-bg">
      <div className="absolute inset-0">
        <img src={HERO_IMG} alt="" className="h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/55 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-transparent to-background/85" />
      </div>

      <h1
        className="pointer-events-none absolute inset-0 flex items-center justify-center text-outline font-display font-bold leading-none select-none"
        style={{ fontSize: "min(22vw, 22rem)", letterSpacing: "-0.05em" }}
      >
        ASHOK
      </h1>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24 md:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="mono-label">Available for entry-level opportunities</span>
          </div>

          <p className="mono-label mb-4">BADISA ASHOK / CSE</p>
          <h2
            className="font-display font-bold leading-[0.95] tracking-tight text-foreground"
            style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)" }}
          >
            Engineering the
            <br />
            <span className="text-primary">Invisible</span>, Visualizing
            <br />
            the <span className="text-accent">Complex</span>.
          </h2>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Computer Science Engineering student turning curiosity into code — building
            foundations across programming, web and data, one disciplined line at a time.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton onClick={() => document.getElementById("lab")?.scrollIntoView({ behavior: "smooth" })}>
              View the Lab <ArrowDown className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton variant="ghost" onClick={onContact}>
              <Mail className="h-4 w-4" /> Initiate Contact
            </MagneticButton>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 mono-label">
            <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-primary" /> Palnadu, Andhra Pradesh</span>
            <span>badisab99999@gmail.com</span>
            <span>+91 82475 20636</span>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 mono-label flex flex-col items-center gap-2">
        <span>Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
}
