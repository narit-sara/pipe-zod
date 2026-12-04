import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Menu, MenuCategory, menus } from './menus.data.js';

const VALID_CATEGORIES: MenuCategory[] = ['rice', 'noodle', 'drink', 'dessert'];

@Injectable()
export class MenusService {
  private items: Menu[] = [...menus];
  private nextId = 11;

  findAll(
    shop: string | undefined,
    maxPrice: number | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;

    if (shop !== undefined && shop.trim() !== '') {
      filtered = filtered.filter((item) => item.shop === shop);
    }

    if (maxPrice !== undefined) {
      filtered = filtered.filter((item) => item.price <= maxPrice);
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
    return this.items.filter((item) => {
      const text = `${item.name} ${item.shop}`.toLowerCase();
      return text.includes(k);
    });
  }

  findOne(id: number): Menu {
    const menu = this.items.find((item) => item.id === id);
    if (!menu) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }
    return menu;
  }

  create(input: Omit<Menu, 'id'>): Menu {
    this.validatePayload(input, true);
    const menu: Menu = { id: this.nextId++, ...input };
    this.items.push(menu);
    return menu;
  }

  update(id: number, changes: Partial<Omit<Menu, 'id'>>): Menu {
    const menu = this.findOne(id);
    this.validatePayload(changes, false);
    Object.assign(menu, changes);
    return menu;
  }

  remove(id: number): void {
    const menu = this.findOne(id);
    this.items.splice(this.items.indexOf(menu), 1);
  }

  private validatePayload(data: Partial<Omit<Menu, 'id'>>, isCreate: boolean) {
    if (isCreate || data.name !== undefined) {
      if (
        typeof data.name !== 'string' ||
        data.name.trim().length < 1 ||
        data.name.trim().length > 120
      ) {
        throw new BadRequestException('name ต้องเป็นข้อความยาว 1 ถึง 120 อักขระ');
      }
    }

    if (isCreate || data.shop !== undefined) {
      if (
        typeof data.shop !== 'string' ||
        data.shop.trim().length < 1 ||
        data.shop.trim().length > 60
      ) {
        throw new BadRequestException('shop ต้องเป็นข้อความยาว 1 ถึง 60 อักขระ');
      }
    }

    if (isCreate || data.category !== undefined) {
      if (!VALID_CATEGORIES.includes(data.category as MenuCategory)) {
        throw new BadRequestException(
          `category ต้องเป็นหนึ่งใน: ${VALID_CATEGORIES.join(', ')}`,
        );
      }
    }

    if (isCreate || data.price !== undefined) {
      if (
        typeof data.price !== 'number' ||
        !Number.isInteger(data.price) ||
        data.price < 10 ||
        data.price > 500
      ) {
        throw new BadRequestException('price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500');
      }
    }

    if (isCreate || data.spicyLevel !== undefined) {
      if (
        typeof data.spicyLevel !== 'number' ||
        !Number.isInteger(data.spicyLevel) ||
        data.spicyLevel < 0 ||
        data.spicyLevel > 5
      ) {
        throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5');
      }
    }
  }
}