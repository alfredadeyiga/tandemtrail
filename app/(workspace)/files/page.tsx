import Metrics from "@/components/files/metrics";
import Recent from "@/components/files/recent";
import { Metadata } from "next";
import Folders from "@/components/files/folders";
import PageHeading from "@/components/ui/heading";

export const metadata: Metadata = {
  title: "Files",
};

export default function FilesPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <PageHeading actionLink="/files/new" actionText="Upload file">
        A shared home for project documents, creative assets, contracts and
        final deliverables.
      </PageHeading>

      <Metrics />

      <Folders />

      <Recent />
    </div>
  );
}
