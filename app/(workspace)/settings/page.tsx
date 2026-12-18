import Notifications from "@/components/settings/notifications";
import Profile from "@/components/settings/profile";
import Security from "@/components/settings/security";
import Workspace from "@/components/settings/workspace";
import PageHeading from "@/components/ui/heading";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <PageHeading>
        Manage your personal profile, workspace identity, notifications and
        account preferences.
      </PageHeading>

      <div className="space-y-5">
        <Profile />
        <Workspace />
        <Notifications />
        <Security />
      </div>
    </div>
  );
}
