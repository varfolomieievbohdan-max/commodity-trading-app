import { notFound } from 'next/navigation';
import { LESSONS, getLesson } from '@/lib/content';
import { LessonView } from './LessonView';

export const dynamicParams = false;
export const generateStaticParams = () => LESSONS.map((l) => ({ id: l.id }));

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!getLesson(id)) notFound();
  return <LessonView id={id} />;
}
