import Metrics from "@/components/tasks/metrics";
import Board from "@/components/tasks/board";
import Breakdown from "@/components/tasks/breakdown";
import { Metadata } from "next";
import PageHeading from "@/components/ui/heading";

export const metadata: Metadata = {
  title: "Tasks",
};

export default function TasksPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <PageHeading actionLink="/my-tasks/new" actionText="New task">
        Organise priorities, keep due dates visible and track work through
        completion.
      </PageHeading>

      <Metrics />

      <Board />

      <Breakdown />
    </div>
  );
}
