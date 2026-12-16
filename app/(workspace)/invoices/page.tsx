import Metrics from "@/components/invoices/metrics";
import Hero from "@/components/invoices/hero";
import Register from "@/components/invoices/register";
import Overview from "@/components/invoices/overview";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Invoices",
};

export default function InvoicesPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <Hero />

      <Metrics />

      <Register />

      <Overview />
    </div>
  );
}
