import { motion } from "framer-motion";
import { GraduationCap, School, BookOpen, Award } from "lucide-react";
import SectionLabel from "./SectionLabel";

const MILESTONES = [
  {
    icon: GraduationCap,
    period: "Present · 4th Year",
    title: "B.Tech — Computer Science & Engineering",
    place: "AM Reddy Memorial College of Engineering & Technology, Narasaraopet",
    detail: "Currently pursuing, building depth across programming, web and data systems.",
    accent: true,
  },
  {
    icon: BookOpen,
    period: "Intermediate",
    title: "Vagdevi Junior College",
    place: "Andhra Pradesh",
    detail: "Completed with 75% — a strong academic base before engineering.",
    accent: false,
  },
  {
    icon: School,
    period: "SSC · 10th Class",
    title: "Z.P.H. School",
    place: "Andhra Pradesh",
    detail: "Completed with 70% — early foundation in discipline and learning.",
    accent: false,
  },
  {
    icon: Award,
    period: "Certification",
    title: "NPTEL — Cloud Computing",
    place: "Online",
    detail: "Certified understanding of cloud architecture and deployment models.",
    accent: true,
  },
];

export default function ExperienceTimeline() {
  return (
    <section id="journey" className="relative py-28 px-6 md:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="04">Professional Synthesis</SectionLabel>
        <h2 className="mt-6 font-display font-bold tracking-tight" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
          The <span className="text-primary">journey</span>, illuminated
        </h2>

        <div className="relative mt-14 pl-8 md:pl-0">
          <div className="absolute left-3 top-0 h-full w-px bg-border md:left-1/3 md:-translate-x-1/2" />
          <motion.div
            className="absolute left-3 top-0 w-px bg-primary md:left-1/3 md:-translate-x-1/2 glow-primary"
            style={{ originY: 0 }}
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />

          <div className="space-y-12">
            {MILESTONES.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-8"
              >
                <span className={`absolute -left-[1.45rem] top-1.5 flex h-3 w-3 rounded-full md:left-1/3 md:-ml-1.5 ${m.accent ? "bg-primary glow-primary" : "bg-muted-foreground"}`} />
                <div className="md:col-span-1 md:text-right md:pr-10">
                  <span className="mono-label">{m.period}</span>
                </div>
                <div className="md:col-span-2 md:pl-10">
                  <div className="flex items-center gap-3">
                    <m.icon className={`h-5 w-5 ${m.accent ? "text-primary" : "text-muted-foreground"}`} />
                    <h3 className="font-display text-xl font-semibold">{m.title}</h3>
                  </div>
                  <p className="mt-1 text-sm font-medium text-foreground/80">{m.place}</p>
                  <p className="mt-2 max-w-xl text-muted-foreground">{m.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
