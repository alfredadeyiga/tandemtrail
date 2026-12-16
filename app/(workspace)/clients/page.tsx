import Metrics from "@/components/clients/metrics";
import Hero from "@/components/clients/hero";
import Directory from "@/components/clients/directory";
import Breakdown from "@/components/clients/breakdown";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clients",
};

export default function ClientsPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <Hero />

      <Metrics />

      <Directory />

      <Breakdown />
    </div>
  );
}
