import Metrics from "@/components/clients/metrics";
import Directory from "@/components/clients/directory";
import Breakdown from "@/components/clients/breakdown";
import { Metadata } from "next";
import PageHeading from "@/components/ui/heading";

export const metadata: Metadata = {
  title: "Clients",
};

export default function ClientsPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <PageHeading actionLink="/clients/new" actionText="New client">
        Keep client relationships, contact details, active engagements and
        account history together.
      </PageHeading>

      <Metrics />

      <Directory />

      <Breakdown />
    </div>
  );
}
