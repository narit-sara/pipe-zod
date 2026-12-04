export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Sony Alpha A6400', type: 'camera', status: 'available', pricePerDay: 500, year: 2565 },
  { id: 2, name: 'MacBook Pro 14 M3', type: 'laptop', status: 'borrowed', pricePerDay: 800, year: 2567 },
  { id: 3, name: 'Epson EB-X51', type: 'projector', status: 'available', pricePerDay: 350, year: 2564 },
  { id: 4, name: 'DHT22 Temperature Sensor', type: 'sensor', status: 'available', pricePerDay: 50, year: 2566 },
  { id: 5, name: 'Canon EOS R50', type: 'camera', status: 'repair', pricePerDay: 450, year: 2566 },
  { id: 6, name: 'Dell Latitude 5440', type: 'laptop', status: 'available', pricePerDay: 400, year: 2566 },
  { id: 7, name: 'Ultrasonic HC-SR04', type: 'sensor', status: 'borrowed', pricePerDay: 30, year: 2565 },
  { id: 8, name: 'BenQ MS560', type: 'projector', status: 'available', pricePerDay: 300, year: 2563 },
  { id: 9, name: 'ASUS ROG Zephyrus G14', type: 'laptop', status: 'available', pricePerDay: 750, year: 2568 },
  { id: 10, name: 'LiDAR TFmini-S', type: 'sensor', status: 'available', pricePerDay: 150, year: 2567 },
];