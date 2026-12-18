import { Metadata } from "next";
import Modal from "@/components/ui/modal";
import TeamPage from "../page";
import TeamForm from "@/components/team/team-form";

export const metadata: Metadata = {
  title: "Team",
};

export default function NewMemberPage() {
  return (
    <>
      <TeamPage />

      <Modal title="Invite team member">
        <TeamForm />
      </Modal>
    </>
  );
}
