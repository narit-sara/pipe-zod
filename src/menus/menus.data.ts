export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูกรอบไข่ดาว', shop: 'ครัวป้าแจ๋ว', category: 'rice', price: 55, spicyLevel: 4 },
  { id: 2, name: 'ก๋วยเตี๋ยวเรือหมูน้ำตก', shop: 'เตี๋ยวเรือลุงพล', category: 'noodle', price: 45, spicyLevel: 3 },
  { id: 3, name: 'ชาไทยเย็น', shop: 'ร้านน้ำป้าติ๋ม', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 4, name: 'บัวลอยไข่หวาน', shop: 'หวานเย็นแม่น้อย', category: 'dessert', price: 30, spicyLevel: 0 },
  { id: 5, name: 'ข้าวผัดต้มยำทะเล', shop: 'ครัวป้าแจ๋ว', category: 'rice', price: 65, spicyLevel: 4 },
  { id: 6, name: 'บะหมี่เกี๊ยวหมูแดง', shop: 'เตี๋ยวเรือลุงพล', category: 'noodle', price: 50, spicyLevel: 1 },
  { id: 7, name: 'อเมริกาโน่เย็น', shop: 'ร้านน้ำป้าติ๋ม', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 8, name: 'ข้าวหมูทอดกระเทียม', shop: 'ครัวป้าแจ๋ว', category: 'rice', price: 45, spicyLevel: 0 },
  { id: 9, name: 'ทับทิมกรอบกะทิสด', shop: 'หวานเย็นแม่น้อย', category: 'dessert', price: 30, spicyLevel: 0 },
  { id: 10, name: 'ราดหน้าเส้นใหญ่หมูหมัก', shop: 'เตี๋ยวเรือลุงพล', category: 'noodle', price: 50, spicyLevel: 0 },
];