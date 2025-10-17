import * as Icons from 'lucide-react';
import type { Device } from '../types';

interface DeviceCardProps {
  device: Device;
  onToggle: (deviceId: string) => void;
}

export default function DeviceCard({ device, onToggle }: DeviceCardProps) {
  const IconComponent = (Icons as any)[device.icon] || Icons.Power;

  return (
    <div className={`device-card ${device.isOn ? 'active' : ''}`}>
      <div className="device-header">
        <div className="device-icon">
          <IconComponent size={24} />
        </div>
        <button
          className={`device-toggle ${device.isOn ? 'on' : 'off'}`}
          onClick={() => onToggle(device.id)}
          aria-label={`Toggle ${device.name}`}
        >
          <div className="toggle-slider" />
        </button>
      </div>
      <div className="device-info">
        <div className="device-name">{device.name}</div>
        {device.currentValue !== undefined && device.unit && (
          <div className="device-value">
            {device.currentValue}{device.unit}
          </div>
        )}
        <div className="device-status">{device.isOn ? 'On' : 'Off'}</div>
      </div>
    </div>
  );
}
