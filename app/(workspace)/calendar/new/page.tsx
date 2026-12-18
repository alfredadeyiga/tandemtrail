import { Metadata } from "next";
import Modal from "@/components/ui/modal";
import CalendarPage from "../page";
import CalendarForm from "@/components/calendar/calendar-form";

export const metadata: Metadata = {
  title: "Calendar",
};

export default function NewEventPage() {
  return (
    <>
      <CalendarPage />

      <Modal title="Create new event">
        <CalendarForm />
      </Modal>
    </>
  );
}
