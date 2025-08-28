import { useLoaderData } from "react-router";
import TrailHeader from "../TrailHeader";
import TrailNavTabs from "../TrailNavTabs";
import TrailVideosGrid from "../TrailVideosGrid";

export default function TrailPage() {
  const trailData = useLoaderData(); // connect to backend to fetch trail info

  return (
    <main className="w-full min-h-screen bg-background text-foreground pt-16 overflow-y-auto">
      {/* Header */}
      <TrailHeader trailData={trailData} />

      {/* Tabs */}
      <TrailNavTabs tabs={["Videos", "About"]} />

      {/* Content: For now, only Videos */}
      <TrailVideosGrid videos={trailData?.videos} />
    </main>
  );
}
