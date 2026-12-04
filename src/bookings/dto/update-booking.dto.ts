import { RoomCode } from '../bookings.data.js';

export class UpdateBookingDto {
  room?: RoomCode;
  bookedBy?: string;
  date?: string;
  startHour?: number;
  hours?: number;
}