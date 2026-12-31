import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Terminal, Code2, Database } from "lucide-react";
import SectionLabel from "./SectionLabel";

const ITEMS = [
  {
    icon: Terminal,
    title: "Python CLI Toolkit",
    problem: "Practice core programming logic through small, reusable command-line utilities.",
    solution: "Built foundational scripts exercising control flow, functions and data handling in Python.",
    stack: ["Python", "CLI"],
    tag: "Academic Build",
  },
  {
    icon: Code2,
    title: "Responsive Web Pages",
    problem: "Translate design intent into clean, accessible markup.",
    solution: "Hand-coded semantic HTML with CSS layouts that adapt across screen sizes.",
    stack: ["HTML", "CSS"],
    tag: "Academic Build",
  },
  {
    icon: Database,
    title: "SQL Schema Practice",
    problem: "Understand how data relates and how to ask it questions.",
    solution: "Modeled simple relational schemas and wrote queries to retrieve, filter and join records.",
    stack: ["SQL", "Schema"],
    tag: "Academic Build",
  },
];

export default function LogicLab() {
  return (
    <section id="lab" className="relative py-28 px-6 md:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="03">Logic Lab</SectionLabel>
        <div className="mt-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display font-bold tracking-tight" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            Foundations, <span className="text-accent">proven</span> in practice
          </h2>
          <p className="max-w-md text-muted-foreground">Academic explorations that turn classroom concepts into working code — plus a certified step into cloud.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-strong relative mt-12 overflow-hidden rounded-2xl p-7 md:p-9"
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <BadgeCheck className="h-10 w-10 text-primary" />
              <div>
                <span className="mono-label text-primary">Certification</span>
                <h3 className="mt-1 font-display text-2xl font-semibold">NPTEL — Cloud Computing</h3>
                <p className="mt-2 max-w-lg text-muted-foreground">Completed NPTEL certification in Cloud Computing, building understanding of cloud architecture, services and deployment models.</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-primary/40 bg-primary/10 px-4 py-2 font-mono text-xs text-primary md:self-auto">
              VERIFIED
            </span>
          </div>
        </motion.div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {ITEMS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group glass relative flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <p.icon className="h-7 w-7 text-primary" />
                <span className="mono-label">{p.tag}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{p.title}</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="mono-label text-accent">Problem</dt>
                  <dd className="mt-1 text-muted-foreground">{p.problem}</dd>
                </div>
                <div>
                  <dt className="mono-label text-primary">Solution</dt>
                  <dd className="mt-1 text-muted-foreground">{p.solution}</dd>
                </div>
              </dl>
              <div className="mt-5 flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[0.7rem]">
                      {s}
                    </span>
                  ))}
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
