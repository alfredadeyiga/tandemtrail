import Metrics from "@/components/calendar/metrics";
import Upcoming from "@/components/calendar/upcoming";
import { Metadata } from "next";
import PageHeading from "@/components/ui/heading";

export const metadata: Metadata = {
  title: "Calendar",
};

export default function CalendarPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <PageHeading actionLink="/calendar/new" actionText="New event">
        See project milestones, client meetings, deadlines and team commitments
        in one place.
      </PageHeading>

      <Metrics />

      <Upcoming />
    </div>
  );
}
