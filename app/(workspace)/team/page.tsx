import Metrics from "@/components/team/metrics";
import Hero from "@/components/team/hero";
import Directory from "@/components/team/directory";
import { Metadata } from "next";
import Pending from "@/components/team/pending";

export const metadata: Metadata = {
  title: "Team",
};

export default function TeamPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <Hero />

      <Metrics />
      
      <Directory />

      <Pending />
    </div>
  );
}
