import type { Metadata } from "next";
import { PageHeader } from "@/components/portfolio/page-header";
import { AboutContent } from "@/components/portfolio/about-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "James Edeoghon is a podcaster, reader and chronicler of diasporic desire.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="About the author"
        title="The Man"
        description="Podcaster, reader and chronicler of diasporic desire."
      />
      <AboutContent />
    </>
  );
}
