import Metrics from "@/components/calendar/metrics";
import Hero from "@/components/calendar/hero";
import Upcoming from "@/components/calendar/upcoming";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calendar",
};

export default function CalendarPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <Hero />

      <Metrics />

      <Upcoming />
    </div>
  );
}
