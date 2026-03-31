"use client";

import { useThemeAccent } from "@/components/providers";
import { ProfessionalTemplate } from "@/components/templates/professional";
import { MinimalTemplate } from "@/components/templates/minimal";
import { CreativeTemplate } from "@/components/templates/creative";
import type { ResumeData } from "@/types";

interface TemplateSwitcherProps {
  data: ResumeData;
}

/**
 * TemplateSwitcher reads the current template from context
 * and renders the correct template with the same data.
 */
export function TemplateSwitcher({ data }: TemplateSwitcherProps) {
  const { template } = useThemeAccent();

  switch (template) {
    case "minimal":
      return <MinimalTemplate data={data} />;
    case "creative":
      return <CreativeTemplate data={data} />;
    case "professional":
    default:
      return <ProfessionalTemplate data={data} />;
  }
}
