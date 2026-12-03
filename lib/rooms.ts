import { LESSONS, type Lesson } from './content';

export type RoomId =
  | 'trading-floor'
  | 'traders-desk'
  | 'operations-room'
  | 'chartering'
  | 'legal-suite'
  | 'document-vault'
  | 'research-library'
  | 'junior-desk';

export interface Room {
  id: RoomId;
  name: string;
  short: string;
  blurb: string;
  categories: number[];
  unlockRank: number; // career rank (1-5) that opens the door
  // Floor-plan box in a 350 x 520 grid
  box: { x: number; y: number; w: number; h: number };
  door?: { x: number; y: number }; // door opening (centre), for NPC paths
}

export const ROOMS: Room[] = [
  {
    id: 'trading-floor', name: 'Trading Floor', short: 'Foundations',
    blurb: 'Markets, players, lingo and pricing. Everyone starts here.',
    categories: [1, 2, 3, 4], unlockRank: 1, box: { x: 0, y: 0, w: 350, h: 170 },
  },
  {
    id: 'traders-desk', name: "Trader's Desk", short: 'TA track',
    blurb: 'Morning reports, positions, P&L, recaps and arb sheets.',
    categories: [5], unlockRank: 2, box: { x: 0, y: 168, w: 176, h: 152 }, door: { x: 77, y: 169 },
  },
  {
    id: 'operations-room', name: 'Operations Room', short: 'Ops track',
    blurb: 'Nominations, vetting, laytime, pipelines, payment and claims.',
    categories: [6], unlockRank: 2, box: { x: 174, y: 168, w: 176, h: 152 }, door: { x: 253, y: 169 },
  },
  { id: 'chartering', name: 'Chartering', short: 'Rank 3', blurb: 'Ships, freight, ports and routes, and what is really in the hold.', categories: [9, 10], unlockRank: 3, box: { x: 0, y: 318, w: 176, h: 112 } },
  { id: 'legal-suite', name: 'Legal Suite', short: 'Rank 3', blurb: 'Delivery terms, contracts, compliance, sanctions and risk.', categories: [7, 11, 12], unlockRank: 3, box: { x: 174, y: 318, w: 176, h: 112 } },
  { id: 'document-vault', name: 'Document Vault', short: 'Rank 3', blurb: 'Bills of lading, document sets, LOIs and letters of credit.', categories: [8], unlockRank: 3, box: { x: 0, y: 428, w: 117, h: 92 } },
  { id: 'research-library', name: 'Research Library', short: 'Rank 3', blurb: 'Energy and metals markets, what moves prices, and the firms you will meet.', categories: [13, 14, 15, 16], unlockRank: 3, box: { x: 115, y: 428, w: 120, h: 92 } },
  { id: 'junior-desk', name: 'Junior Desk', short: 'Rank 4', blurb: 'Your own book: P&L, positions, trading strategies and structuring deals.', categories: [17, 18, 19], unlockRank: 4, box: { x: 233, y: 428, w: 117, h: 92 } },
];

export const getRoom = (id: string) => ROOMS.find((r) => r.id === id);
export const roomLessons = (room: Room): Lesson[] => LESSONS.filter((l) => room.categories.includes(l.category));
export const roomOfLesson = (lesson: Lesson) => ROOMS.find((r) => r.categories.includes(lesson.category))!;
export const CONTENT_ROOMS = ROOMS.filter((r) => r.categories.length > 0);
