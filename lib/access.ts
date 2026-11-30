import type { Lesson } from './content';
import { accessRank } from './ranks';
import { roomLessons, roomOfLesson, type Room } from './rooms';
import type { Progress } from './progress';

export const roomOpen = (p: Progress, room: Room) => accessRank(p) >= room.unlockRank;
export const roomHasContent = (room: Room) => room.categories.length > 0;

/** Lessons open one after another inside a room. */
export function lessonOpen(p: Progress, lesson: Lesson) {
  const room = roomOfLesson(lesson);
  if (!roomOpen(p, room)) return false;
  if (p.demo) return true;
  const ls = roomLessons(room);
  const i = ls.findIndex((l) => l.id === lesson.id);
  return i === 0 || !!p.completed[ls[i - 1].id] || !!p.completed[lesson.id];
}

export function nextLesson(p: Progress, room: Room) {
  return roomLessons(room).find((l) => !p.completed[l.id] && lessonOpen(p, l));
}
