import Metrics from "@/components/projects/metrics";
import Directory from "@/components/projects/directory";
import Progress from "@/components/projects/progress";
import { Metadata } from "next";
import PageHeading from "@/components/ui/heading";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <PageHeading actionLink="/projects/new" actionText ="New project">
        Plan, track and deliver client work from kickoff through final handoff.
      </PageHeading>

      <Metrics />

      <Directory />

      <Progress />
    </div>
  );
}
