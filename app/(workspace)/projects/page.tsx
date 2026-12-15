import Metrics from "@/components/projects/metrics";
import Hero from "@/components/projects/hero";
import Directory from "@/components/projects/directory";
import Progress from "@/components/projects/progress";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <Hero />

      <Metrics />

      <Directory />

      <Progress />
    </div>
  );
}
