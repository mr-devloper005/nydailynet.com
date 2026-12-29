import { TaskDetailPage } from "@/components/tasks/task-detail-page";
import { buildPostMetadata, buildTaskMetadata } from "@/lib/seo";
import { fetchTaskPostBySlug } from "@/lib/task-data";

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = await fetchTaskPostBySlug("classified", resolvedParams.slug);
  return post ? await buildPostMetadata("classified", post) : await buildTaskMetadata("classified");
}

export default async function ClassifiedDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  return <TaskDetailPage task="classified" slug={resolvedParams.slug} />;
}
