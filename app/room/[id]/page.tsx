import { notFound } from 'next/navigation';
import { CONTENT_ROOMS, getRoom } from '@/lib/rooms';
import { RoomView } from './RoomView';

export const dynamicParams = false;
export const generateStaticParams = () => CONTENT_ROOMS.map((r) => ({ id: r.id }));

export default async function RoomPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const room = getRoom(id);
  if (!room) notFound();
  return <RoomView id={room.id} />;
}
