import { TaskDetailPage } from '@/components/tasks/task-detail-page'
import { buildPostMetadata, buildTaskMetadata } from '@/lib/seo'
import { fetchTaskPostBySlug } from '@/lib/task-data'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params
  const post = await fetchTaskPostBySlug('mediaDistribution', resolvedParams.slug)
  return post ? await buildPostMetadata('mediaDistribution', post) : await buildTaskMetadata('mediaDistribution')
}

export default async function UpdateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params
  return <TaskDetailPage task="mediaDistribution" slug={resolvedParams.slug} />
}
