import { Metadata } from "next";
import Modal from "@/components/ui/modal";
import InvoicesPage from "../page";
import InvoicesForm from "@/components/invoices/invoices-form";

export const metadata: Metadata = {
  title: "Invoices",
};

export default function NewInvoicePage() {
  return (
    <>
      <InvoicesPage />

      <Modal title="Create new invoice">
        <InvoicesForm />
      </Modal>
    </>
  );
}
