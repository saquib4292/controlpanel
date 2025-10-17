import type { Room } from '../types';
import RoomCard from './RoomCard';

interface RoomsListProps {
  rooms: Room[];
  selectedRoomId: string | null;
  onRoomSelect: (roomId: string) => void;
}

export default function RoomsList({ rooms, selectedRoomId, onRoomSelect }: RoomsListProps) {
  return (
    <div className="rooms-section">
      <h2 className="section-title">Rooms</h2>
      <div className="rooms-scroll">
        {rooms.map((room) => (
          <RoomCard
            key={room.id}
            room={room}
            isSelected={selectedRoomId === room.id}
            onClick={() => onRoomSelect(room.id)}
          />
        ))}
      </div>
    </div>
  );
}
