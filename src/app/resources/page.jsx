import ResourceCategories from "@/components/resources/ResourceCategories";
import ResourceList from "@/components/resources/ResourceList";
import { getResources } from "@/lib/resources";

export const dynamic = "force-dynamic";

const VALID_CATEGORIES = ["javascript", "react", "nextjs", "css"];

export const metadata = {
  title: "Resource Library | DevBookmarks",
  description: "Browse and organize your saved developer resources.",
};

export default async function Resources({ searchParams }) {
  const params = await searchParams;

  const requestedCategory =
    typeof params.category === "string" ? params.category.toLowerCase() : "all";

  const selectedCategory = VALID_CATEGORIES.includes(requestedCategory)
    ? requestedCategory
    : "all";

  const resources = await getResources();

  const filteredResources =
    selectedCategory === "all"
      ? resources
      : resources.filter(
          (resource) =>
            resource.category.toLowerCase().replace(".", "") ===
            selectedCategory,
        );

  return (
    <section className="pt-20">
      <ResourceCategories selectedCategory={selectedCategory} />
      <ResourceList
        title="Your Resource Library"
        description="Browse all your saved developer resources."
        resources={filteredResources}
      />
    </section>
  );
}
