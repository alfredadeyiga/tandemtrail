import { Metadata } from "next";
import Modal from "@/components/ui/modal";
import FilesPage from "../page";
import FilesForm from "@/components/files/files-form";

export const metadata: Metadata = {
  title: "Files",
};

export default function NewfilePage() {
  return (
    <>
      <FilesPage />

      <Modal title="Upload file">
        <FilesForm />
      </Modal>
    </>
  );
}
