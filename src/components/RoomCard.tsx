import * as Icons from 'lucide-react';
import type { Room } from '../types';

interface RoomCardProps {
  room: Room;
  isSelected: boolean;
  onClick: () => void;
}

export default function RoomCard({ room, isSelected, onClick }: RoomCardProps) {
  const IconComponent = (Icons as any)[room.icon] || Icons.Home;

  return (
    <div
      className={`room-card ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      <div className="room-image" style={{ backgroundImage: `url(${room.imageUrl})` }}>
        <div className="room-overlay" />
      </div>
      <div className="room-info">
        <div className="room-icon">
          <IconComponent size={20} />
        </div>
        <div className="room-details">
          <div className="room-name">{room.name}</div>
          <div className="room-devices">{room.activeDevices} devices</div>
        </div>
      </div>
    </div>
  );
}
