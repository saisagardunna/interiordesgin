import { notFound } from 'next/navigation'
import { projectsData } from '@/lib/projectsData'
import ProjectFullscreenGallery from '@/components/ProjectFullscreenGallery'
import ProjectDetail from '@/components/ProjectDetail'

export function generateStaticParams() {
  return Object.keys(projectsData).map((slug) => ({ slug }))
}

export default async function ProjectDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams?: Promise<{ photo?: string }>
}) {
  const { slug } = await params
  const resolvedSearchParams = searchParams ? await searchParams : {}

  const project = projectsData[slug]
  if (!project) {
    notFound()
  }

  // ?photo=N opens the full-screen viewer at that photo
  if (resolvedSearchParams.photo !== undefined) {
    const initialPhotoIndex = parseInt(resolvedSearchParams.photo, 10) || 0
    return <ProjectFullscreenGallery project={project} initialIndex={initialPhotoIndex} />
  }

  const slugs = Object.keys(projectsData)
  const i = slugs.indexOf(slug)
  const next = projectsData[slugs[(i + 1) % slugs.length]]

  return <ProjectDetail project={project} next={next} />
}
