import { TaskDetailPage } from "@/components/tasks/task-detail-page";
import { buildPostMetadata, buildTaskMetadata } from "@/lib/seo";
import { fetchTaskPostBySlug } from "@/lib/task-data";

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  try {
    const post = await fetchTaskPostBySlug("listing", resolvedParams.slug);
    return post ? await buildPostMetadata("listing", post) : await buildTaskMetadata("listing");
  } catch (error) {
    console.warn("Listing metadata lookup failed", error);
    return await buildTaskMetadata("listing");
  }
}

export default async function ListingDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  return <TaskDetailPage task="listing" slug={resolvedParams.slug} />;
}
