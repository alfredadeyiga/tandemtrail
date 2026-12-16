import Metrics from "@/components/tasks/metrics";
import Hero from "@/components/tasks/hero";
import Board from "@/components/tasks/board";
import Breakdown from "@/components/tasks/breakdown";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tasks",
};

export default function TasksPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <Hero />

      <Metrics />

      <Board />

      <Breakdown />
    </div>
  );
}
