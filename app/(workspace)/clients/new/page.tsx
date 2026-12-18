import { Metadata } from "next";
import Modal from "@/components/ui/modal";
import ClientsPage from "../page";
import ClientsForm from "@/components/clients/clients-form";

export const metadata: Metadata = {
  title: "Clients",
};

export default function NewClientPage() {
  return (
    <>
      <ClientsPage />

      <Modal title="Add new client">
        <ClientsForm />
      </Modal>
    </>
  );
}
