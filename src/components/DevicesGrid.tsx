import type { Device } from '../types';
import DeviceCard from './DeviceCard';

interface DevicesGridProps {
  devices: Device[];
  roomName: string;
  onDeviceToggle: (deviceId: string) => void;
}

export default function DevicesGrid({ devices, roomName, onDeviceToggle }: DevicesGridProps) {
  if (devices.length === 0) {
    return (
      <div className="devices-section">
        <h2 className="section-title">{roomName} Devices</h2>
        <div className="empty-state">
          <p>No devices in this room</p>
        </div>
      </div>
    );
  }

  return (
    <div className="devices-section">
      <h2 className="section-title">{roomName} Devices</h2>
      <div className="devices-grid">
        {devices.map((device) => (
          <DeviceCard
            key={device.id}
            device={device}
            onToggle={onDeviceToggle}
          />
        ))}
      </div>
    </div>
  );
}
