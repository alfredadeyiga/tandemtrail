import Metrics from "@/components/team/metrics";
import Directory from "@/components/team/directory";
import { Metadata } from "next";
import Pending from "@/components/team/pending";
import PageHeading from "@/components/ui/heading";

export const metadata: Metadata = {
  title: "Team",
};

export default function TeamPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <PageHeading actionLink="/team/new-member" actionText="Invite a member">
        Manage the people, roles and project responsibilities that keep your
        organization moving.
      </PageHeading>

      <Metrics />

      <Directory />

      <Pending />
    </div>
  );
}
