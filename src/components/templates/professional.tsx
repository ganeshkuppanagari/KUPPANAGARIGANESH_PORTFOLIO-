"use client";

/**
 * TEMPLATE 1: PROFESSIONAL
 * - Full sections, rich sidebar detail, polished corporate look
 * - Comprehensive layout, all sections visible
 */

import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";

import { Footer } from "@/components/layout/footer";
import type { ResumeData } from "@/types";

interface ProfessionalTemplateProps {
  data: ResumeData;
}

export function ProfessionalTemplate({ data }: ProfessionalTemplateProps) {
  return (
    <main>
      <Hero personal={data.personal} social={data.social} />
      <About personal={data.personal} achievements={data.achievements} education={data.education} />
      <Skills skills={data.skills} />
      <Experience experience={data.experience} />
      <Projects projects={data.projects} />
      <Certifications certifications={data.certifications} />

      <Contact personal={data.personal} />
      <Footer personal={data.personal} social={data.social} />
    </main>
  );
}
