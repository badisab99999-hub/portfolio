import { motion } from "framer-motion";
import { Cpu, Globe, Database, Sparkles } from "lucide-react";
import SectionLabel from "./SectionLabel";

const HUBS = [
  { icon: Cpu, domain: "Programming", tools: ["C", "Python"], note: "Foundational logic & problem-solving" },
  { icon: Globe, domain: "Web Technologies", tools: ["HTML", "CSS"], note: "Structure, semantics & responsive styling" },
  { icon: Database, domain: "Data", tools: ["SQL"], note: "Queries, schema & relational thinking" },
  { icon: Sparkles, domain: "Soft Skills", tools: ["Quick Learner", "Team Collaboration", "Self-Motivated"], note: "Adaptable, positive, cooperative" },
];

export default function SkillConstellation() {
  return (
    <section id="skills" className="relative py-28 px-6 md:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="02">Skill Constellation</SectionLabel>
        <div className="mt-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display font-bold tracking-tight" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            A constellation of <span className="text-primary">domains</span>
          </h2>
          <p className="max-w-md text-muted-foreground">Grouped by discipline rather than ranked by bar — hover a hub to reveal its tools.</p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HUBS.map((hub, i) => (
            <motion.div
              key={hub.domain}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group glass relative rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:glow-primary"
            >
              <div className="flex items-center justify-between">
                <hub.icon className="h-7 w-7 text-primary" />
                <span className="mono-label">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{hub.domain}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{hub.note}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {hub.tools.map((t) => (
                  <span key={t} className="rounded-full border border-border bg-secondary/40 px-3 py-1 font-mono text-xs text-foreground/90 transition-colors group-hover:border-primary/40">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
