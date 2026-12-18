import Metrics from "@/components/invoices/metrics";
import Register from "@/components/invoices/register";
import Overview from "@/components/invoices/overview";
import { Metadata } from "next";
import PageHeading from "@/components/ui/heading";

export const metadata: Metadata = {
  title: "Invoices",
};

export default function InvoicesPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <PageHeading actionLink="/invoices/new" actionText="New invoice">
        Create, send and track client invoices, payment status and outstanding
        balances.
      </PageHeading>

      <Metrics />

      <Register />

      <Overview />
    </div>
  );
}
