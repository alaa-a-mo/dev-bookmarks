import ResourceList from "@/components/resources/ResourceList";
import ResourceStats from "@/components/resources/ResourceStats";
import WelcomeSection from "@/components/WelcomeSection";
import { getResources } from "@/lib/resources";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Home() {
  const resources = await getResources();
  const recentResources = resources.slice(0, 3);

  return (
    <>
      <WelcomeSection />
      <ResourceStats resources={resources} />
      <ResourceList
        title="Recently added"
        description="Your latest saved resources."
        resources={recentResources}
      />
      <div className="mx-auto max-w-5xl px-4 pb-16 text-center sm:px-6">
        <Link
          href="/resources"
          className="font-medium text-orange-500 transition-colors hover:text-orange-400"
        >
          View all resources →
        </Link>
      </div>
    </>
  );
}
