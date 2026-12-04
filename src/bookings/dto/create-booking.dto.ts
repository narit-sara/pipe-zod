import { RoomCode } from '../bookings.data.js';

export class CreateBookingDto {
  room: RoomCode;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}