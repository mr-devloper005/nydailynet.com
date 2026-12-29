import { TaskDetailPage } from "@/components/tasks/task-detail-page";
import { buildPostMetadata, buildTaskMetadata } from "@/lib/seo";
import { fetchTaskPostBySlug } from "@/lib/task-data";

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = await fetchTaskPostBySlug("sbm", resolvedParams.slug);
  return post ? await buildPostMetadata("sbm", post) : await buildTaskMetadata("sbm");
}

export default async function BookmarkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  return <TaskDetailPage task="sbm" slug={resolvedParams.slug} />;
}
