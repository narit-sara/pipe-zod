export type RoomCode = 'R301' | 'R302' | 'R401' | 'R402';

export type Booking = {
  id: number;
  room: RoomCode;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'ธนกฤต วงศ์เรือง', date: '2026-12-05', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'ปวีณา สุขเจริญ', date: '2026-12-05', startHour: 13, hours: 3 },
  { id: 3, room: 'R401', bookedBy: 'อนุชา พรหมมา', date: '2026-12-06', startHour: 10, hours: 1 },
  { id: 4, room: 'R402', bookedBy: 'สิรินทร์ ใจงาม', date: '2026-12-06', startHour: 14, hours: 2 },
  { id: 5, room: 'R301', bookedBy: 'นริศรา นาแพร่', date: '2026-12-07', startHour: 8, hours: 2 },
  { id: 6, room: 'R302', bookedBy: 'นันทิชา แปงทา', date: '2026-12-07', startHour: 11, hours: 4 },
  { id: 7, room: 'R401', bookedBy: 'ธนกฤต วงศ์เรือง', date: '2026-12-08', startHour: 15, hours: 2 },
  { id: 8, room: 'R402', bookedBy: 'ปวีณา สุขเจริญ', date: '2026-12-08', startHour: 9, hours: 1 },
  { id: 9, room: 'R301', bookedBy: 'อนุชา พรหมมา', date: '2026-12-09', startHour: 16, hours: 2 },
  { id: 10, room: 'R401', bookedBy: 'สิรินทร์ ใจงาม', date: '2026-12-10', startHour: 13, hours: 3 },
];