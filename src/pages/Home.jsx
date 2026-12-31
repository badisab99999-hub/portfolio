import { useState } from "react";
import Hero from "@/components/portfolio/Hero";
import SkillConstellation from "@/components/portfolio/SkillConstellation";
import LogicLab from "@/components/portfolio/LogicLab";
import ExperienceTimeline from "@/components/portfolio/ExperienceTimeline";
import FinalCall from "@/components/portfolio/FinalCall";
import ContactOverlay from "@/components/portfolio/ContactOverlay";
import CommandDock from "@/components/portfolio/CommandDock";

export default function Home() {
  const [contactOpen, setContactOpen] = useState(false);
  return (
    <main className="relative">
      <Hero onContact={() => setContactOpen(true)} />
      <SkillConstellation />
      <LogicLab />
      <ExperienceTimeline />
      <FinalCall onContact={() => setContactOpen(true)} />
      <CommandDock />
      <ContactOverlay open={contactOpen} onClose={() => setContactOpen(false)} />
    </main>
  );
}
