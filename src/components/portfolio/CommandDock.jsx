import { useEffect, useState } from "react";
import { Zap } from "lucide-react";

const SECTIONS = [
  { id: "identity", label: "Identity" },
  { id: "skills", label: "Skills" },
  { id: "lab", label: "Lab" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export default function CommandDock() {
  const [active, setActive] = useState("identity");
  const [vivid, setVivid] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("vivid", vivid);
  }, [vivid]);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2">
      <div className="glass-strong flex items-center gap-1 rounded-full p-1.5 shadow-2xl">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => go(s.id)}
            className={`rounded-full px-3.5 py-2 text-xs font-medium transition-all md:px-4 ${
              active === s.id
                ? "bg-primary text-primary-foreground glow-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <span className="hidden md:inline">{s.label}</span>
            <span className="md:hidden">{s.label[0]}</span>
          </button>
        ))}
        <span className="mx-1 h-5 w-px bg-border" />
        <button
          onClick={() => setVivid((v) => !v)}
          title="Toggle Vivid mode"
          className={`rounded-full p-2 transition-colors ${vivid ? "text-accent" : "text-muted-foreground hover:text-foreground"}`}
        >
          <Zap className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
