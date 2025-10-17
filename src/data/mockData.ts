import type { Room, Device } from '../types';

export const rooms: Room[] = [
  {
    id: '1',
    name: 'Living Room',
    icon: 'sofa',
    imageUrl: 'https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg?auto=compress&cs=tinysrgb&w=600',
    activeDevices: 3
  },
  {
    id: '2',
    name: 'Bedroom',
    icon: 'bed',
    imageUrl: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600',
    activeDevices: 2
  },
  {
    id: '3',
    name: 'Kitchen',
    icon: 'utensils',
    imageUrl: 'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=600',
    activeDevices: 2
  },
  {
    id: '4',
    name: 'Bathroom',
    icon: 'droplets',
    imageUrl: 'https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&w=600',
    activeDevices: 3
  },
  {
    id: '5',
    name: 'Office',
    icon: 'briefcase',
    imageUrl: 'https://images.pexels.com/photos/1957477/pexels-photo-1957477.jpeg?auto=compress&cs=tinysrgb&w=600',
    activeDevices: 3
  }
];

export const devices: Device[] = [
  // Living Room
  {
    id: 'd1',
    roomId: '1',
    name: 'Smart Light',
    type: 'light',
    icon: 'lightbulb',
    isOn: true,
    currentValue: 80,
    unit: '%'
  },
  {
    id: 'd2',
    roomId: '1',
    name: 'Air Conditioner',
    type: 'ac',
    icon: 'wind',
    isOn: true,
    currentValue: 22,
    unit: '°C'
  },
  {
    id: 'd3',
    roomId: '1',
    name: 'Smart TV',
    type: 'tv',
    icon: 'tv',
    isOn: false
  },
  {
    id: 'd4',
    roomId: '1',
    name: 'Smart Speaker',
    type: 'speaker',
    icon: 'volume-2',
    isOn: true,
    currentValue: 65,
    unit: '%'
  },
  // Bedroom
  {
    id: 'd5',
    roomId: '2',
    name: 'Ceiling Light',
    type: 'light',
    icon: 'lightbulb',
    isOn: false,
    currentValue: 0,
    unit: '%'
  },
  {
    id: 'd6',
    roomId: '2',
    name: 'Table Lamp',
    type: 'light',
    icon: 'lamp-desk',
    isOn: true,
    currentValue: 60,
    unit: '%'
  },
  {
    id: 'd7',
    roomId: '2',
    name: 'Air Conditioner',
    type: 'ac',
    icon: 'wind',
    isOn: true,
    currentValue: 20,
    unit: '°C'
  },
  {
    id: 'd8',
    roomId: '2',
    name: 'Smart Curtains',
    type: 'curtain',
    icon: 'maximize-2',
    isOn: false
  },
  // Kitchen
  {
    id: 'd9',
    roomId: '3',
    name: 'Overhead Light',
    type: 'light',
    icon: 'lightbulb',
    isOn: true,
    currentValue: 100,
    unit: '%'
  },
  {
    id: 'd10',
    roomId: '3',
    name: 'Coffee Maker',
    type: 'appliance',
    icon: 'coffee',
    isOn: false
  },
  {
    id: 'd11',
    roomId: '3',
    name: 'Smart Fridge',
    type: 'appliance',
    icon: 'refrigerator',
    isOn: true,
    currentValue: 4,
    unit: '°C'
  },
  {
    id: 'd12',
    roomId: '3',
    name: 'Exhaust Fan',
    type: 'fan',
    icon: 'fan',
    isOn: false
  },
  // Bathroom
  {
    id: 'd13',
    roomId: '4',
    name: 'Mirror Light',
    type: 'light',
    icon: 'lightbulb',
    isOn: true,
    currentValue: 90,
    unit: '%'
  },
  {
    id: 'd14',
    roomId: '4',
    name: 'Water Heater',
    type: 'heater',
    icon: 'thermometer',
    isOn: true,
    currentValue: 45,
    unit: '°C'
  },
  {
    id: 'd15',
    roomId: '4',
    name: 'Exhaust Fan',
    type: 'fan',
    icon: 'fan',
    isOn: true
  },
  // Office
  {
    id: 'd16',
    roomId: '5',
    name: 'Desk Lamp',
    type: 'light',
    icon: 'lamp-desk',
    isOn: true,
    currentValue: 75,
    unit: '%'
  },
  {
    id: 'd17',
    roomId: '5',
    name: 'Computer Monitor',
    type: 'display',
    icon: 'monitor',
    isOn: true
  },
  {
    id: 'd18',
    roomId: '5',
    name: 'Air Purifier',
    type: 'purifier',
    icon: 'wind',
    isOn: true
  },
  {
    id: 'd19',
    roomId: '5',
    name: 'Smart Plug',
    type: 'plug',
    icon: 'plug',
    isOn: true
  }
];
