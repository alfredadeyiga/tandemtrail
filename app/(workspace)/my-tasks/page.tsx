import Metrics from "@/components/tasks/metrics";
import Hero from "@/components/tasks/hero";
import Directory from "@/components/tasks/directory";
import Progress from "@/components/tasks/progress";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tasks",
};

export default function TasksPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <Hero />

      <Metrics />

      <Directory />

      <Progress />
    </div>
  );
}
