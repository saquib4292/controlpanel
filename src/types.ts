export interface Room {
  id: string;
  name: string;
  icon: string;
  imageUrl: string;
  activeDevices: number;
}

export interface Device {
  id: string;
  roomId: string;
  name: string;
  type: string;
  icon: string;
  isOn: boolean;
  currentValue?: number;
  unit?: string;
}

export interface WeatherData {
  temperature: number;
  condition: string;
  icon: string;
}
