import Metrics from "@/components/files/metrics";
import Hero from "@/components/files/hero";
import Recent from "@/components/files/recent";
import { Metadata } from "next";
import Folders from "@/components/files/folders";

export const metadata: Metadata = {
  title: "Files",
};

export default function FilesPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <Hero />

      <Metrics />

      <Folders />
      
      <Recent />
    </div>
  );
}
