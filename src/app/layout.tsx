import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  title: "Developer Portfolio",
  description: "Professional portfolio — Full Stack Developer specializing in React, Next.js, and cloud-native architectures.",
  keywords: ["Full Stack Developer", "React", "Next.js", "TypeScript", "Portfolio", "Software Engineer"],
  openGraph: {
    title: "Developer Portfolio",
    description: "Building digital experiences that matter.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Developer Portfolio",
    description: "Building digital experiences that matter.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
        <SpeedInsights />
      </body>
    </html>
  );
}
