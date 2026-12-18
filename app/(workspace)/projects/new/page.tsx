import { Metadata } from "next";
import ProjectsPage from "../page";
import Modal from "@/components/ui/modal";
import ProjectsForm from "@/components/projects/projects-form";

export const metadata: Metadata = {
  title: "Projects",
};

export default function NewProjectPage() {
  return (
    <>
      <ProjectsPage />

      <Modal title="Create new project">
        <ProjectsForm />
      </Modal>
    </>
  );
}
