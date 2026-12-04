import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Booking, RoomCode, bookings } from './bookings.data.js';

const VALID_ROOMS: RoomCode[] = ['R301', 'R302', 'R401', 'R402'];
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function isValidDateString(value: string): boolean {
  if (!DATE_REGEX.test(value)) {
    return false;
  }
  const [yearStr, monthStr, dayStr] = value.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId = 11;

  findAll(
    room: string | undefined,
    date: string | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;

    if (room !== undefined && room.trim() !== '') {
      if (!VALID_ROOMS.includes(room as RoomCode)) {
        throw new BadRequestException(
          `room ต้องเป็นหนึ่งใน: ${VALID_ROOMS.join(', ')}`,
        );
      }
      filtered = filtered.filter((item) => item.room === room);
    }

    if (date !== undefined) {
      if (!isValidDateString(date)) {
        throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
      }
      filtered = filtered.filter((item) => item.date === date);
    }

    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((item) => item.bookedBy.toLowerCase().includes(k));
  }

  findOne(id: number): Booking {
    const booking = this.items.find((item) => item.id === id);
    if (!booking) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }
    return booking;
  }

  create(input: Omit<Booking, 'id'>): Booking {
    this.validatePayload(input, true);
    const booking: Booking = { id: this.nextId++, ...input };
    this.items.push(booking);
    return booking;
  }

  update(id: number, changes: Partial<Omit<Booking, 'id'>>): Booking {
    const booking = this.findOne(id);
    this.validatePayload(changes, false);
    Object.assign(booking, changes);
    return booking;
  }

  remove(id: number): void {
    const booking = this.findOne(id);
    this.items.splice(this.items.indexOf(booking), 1);
  }

  private validatePayload(data: Partial<Omit<Booking, 'id'>>, isCreate: boolean) {
    if (isCreate || data.room !== undefined) {
      if (!VALID_ROOMS.includes(data.room as RoomCode)) {
        throw new BadRequestException(
          `room ต้องเป็นหนึ่งใน: ${VALID_ROOMS.join(', ')}`,
        );
      }
    }

    if (isCreate || data.bookedBy !== undefined) {
      if (
        typeof data.bookedBy !== 'string' ||
        data.bookedBy.trim().length < 1 ||
        data.bookedBy.trim().length > 80
      ) {
        throw new BadRequestException('bookedBy ต้องเป็นข้อความยาว 1 ถึง 80 อักขระ');
      }
    }

    if (isCreate || data.date !== undefined) {
      if (typeof data.date !== 'string' || !isValidDateString(data.date)) {
        throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
      }
    }

    if (isCreate || data.startHour !== undefined) {
      if (
        typeof data.startHour !== 'number' ||
        !Number.isInteger(data.startHour) ||
        data.startHour < 8 ||
        data.startHour > 18
      ) {
        throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18');
      }
    }

    if (isCreate || data.hours !== undefined) {
      if (
        typeof data.hours !== 'number' ||
        !Number.isInteger(data.hours) ||
        data.hours < 1 ||
        data.hours > 4
      ) {
        throw new BadRequestException('hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4');
      }
    }
  }
}