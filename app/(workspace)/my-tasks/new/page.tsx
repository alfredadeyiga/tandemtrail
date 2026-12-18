import { Metadata } from "next";
import Modal from "@/components/ui/modal";
import TasksPage from "../page";
import TasksForm from "@/components/tasks/tasks-form";

export const metadata: Metadata = {
  title: "Tasks",
};

export default function NewTaskPage() {
  return (
    <>
      <TasksPage />

      <Modal title="Create new task">
        <TasksForm />
      </Modal>
    </>
  );
}
