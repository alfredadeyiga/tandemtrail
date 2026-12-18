import Metrics from "@/components/overview/metrics";
import Projects from "@/components/overview/projects";
import Tasks from "@/components/overview/tasks";
import Upcoming from "@/components/overview/upcoming";
import Urgent from "@/components/overview/urgent";
import PageHeading from "@/components/ui/heading";

export default function Overview() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <PageHeading>
        A clear picture of what is happening across your organization, what
        needs attention and what is coming next.
      </PageHeading>

      <Metrics />

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.5fr_.85fr]">
        <Projects />

        <Urgent />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        <Tasks />

        <Upcoming />
      </div>
    </div>
  );
}
