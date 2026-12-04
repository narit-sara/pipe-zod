import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import {
  Equipment,
  EquipmentStatus,
  EquipmentType,
  equipments,
} from './equipments.data.js';

const VALID_TYPES: EquipmentType[] = ['camera', 'laptop', 'sensor', 'projector'];
const VALID_STATUSES: EquipmentStatus[] = ['available', 'borrowed', 'repair'];

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];
  private nextId = 11;

  findAll(
    type: string | undefined,
    status: string | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;

    if (type !== undefined) {
      if (!VALID_TYPES.includes(type as EquipmentType)) {
        throw new BadRequestException(
          `type ต้องเป็นหนึ่งใน: ${VALID_TYPES.join(', ')}`,
        );
      }
      filtered = filtered.filter((item) => item.type === type);
    }

    if (status !== undefined) {
      if (!VALID_STATUSES.includes(status as EquipmentStatus)) {
        throw new BadRequestException(
          `status ต้องเป็นหนึ่งใน: ${VALID_STATUSES.join(', ')}`,
        );
      }
      filtered = filtered.filter((item) => item.status === status);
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
    return this.items.filter((item) => item.name.toLowerCase().includes(k));
  }

  findOne(id: number): Equipment {
    const equipment = this.items.find((item) => item.id === id);
    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return equipment;
  }

  create(input: Omit<Equipment, 'id'>): Equipment {
    this.validatePayload(input, true);
    const equipment: Equipment = { id: this.nextId++, ...input };
    this.items.push(equipment);
    return equipment;
  }

  update(id: number, changes: Partial<Omit<Equipment, 'id'>>): Equipment {
    const equipment = this.findOne(id);
    this.validatePayload(changes, false);
    Object.assign(equipment, changes);
    return equipment;
  }

  remove(id: number): void {
    const equipment = this.findOne(id);
    this.items.splice(this.items.indexOf(equipment), 1);
  }

  private validatePayload(
    data: Partial<Omit<Equipment, 'id'>>,
    isCreate: boolean,
  ) {
    if (isCreate || data.name !== undefined) {
      if (
        typeof data.name !== 'string' ||
        data.name.trim().length < 1 ||
        data.name.trim().length > 120
      ) {
        throw new BadRequestException('name ต้องเป็นข้อความยาว 1 ถึง 120 อักขระ');
      }
    }

    if (isCreate || data.type !== undefined) {
      if (!VALID_TYPES.includes(data.type as EquipmentType)) {
        throw new BadRequestException(
          `type ต้องเป็นหนึ่งใน: ${VALID_TYPES.join(', ')}`,
        );
      }
    }

    if (isCreate || data.status !== undefined) {
      if (!VALID_STATUSES.includes(data.status as EquipmentStatus)) {
        throw new BadRequestException(
          `status ต้องเป็นหนึ่งใน: ${VALID_STATUSES.join(', ')}`,
        );
      }
    }

    if (isCreate || data.pricePerDay !== undefined) {
      if (
        typeof data.pricePerDay !== 'number' ||
        !Number.isInteger(data.pricePerDay) ||
        data.pricePerDay < 0 ||
        data.pricePerDay > 5000
      ) {
        throw new BadRequestException(
          'pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000',
        );
      }
    }

    if (isCreate || data.year !== undefined) {
      if (
        typeof data.year !== 'number' ||
        !Number.isInteger(data.year) ||
        data.year < 2550 ||
        data.year > 2569
      ) {
        throw new BadRequestException(
          'year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569',
        );
      }
    }
  }
}