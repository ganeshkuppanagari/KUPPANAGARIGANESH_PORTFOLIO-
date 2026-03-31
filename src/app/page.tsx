import { TemplateSwitcher } from "@/components/templates/template-switcher";
import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { HireMeButton } from "@/components/ui/hire-me-button";
import { PageLoader } from "@/components/ui/page-loader";
import resumeData from "@/data/resume.json";
import type { ResumeData } from "@/types";

// Import type-safe data
const data = resumeData as ResumeData;

export default function Home() {
  return (
    <>
      {/* Page loader */}
      <PageLoader />

      {/* Scroll progress indicator */}
      <ScrollProgress />

      {/* Sticky Navbar — only shown for professional template.
          Creative and Minimal have their own navbars built-in. */}
      <Navbar resumeUrl={data.personal.resumeUrl} />

      {/* Floating hire me button */}
      <HireMeButton />

      {/* Template switcher — renders the selected template */}
      <TemplateSwitcher data={data} />
    </>
  );
}
