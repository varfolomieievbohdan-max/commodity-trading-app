import { notFound } from 'next/navigation';
import { CONTENT_ROOMS, getRoom } from '@/lib/rooms';
import { InterviewView } from './InterviewView';

export const dynamicParams = false;
export const generateStaticParams = () => CONTENT_ROOMS.map((r) => ({ id: r.id }));

export default async function InterviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const room = getRoom(id);
  if (!room) notFound();
  return <InterviewView id={room.id} />;
}
