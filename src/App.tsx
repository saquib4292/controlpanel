import { useState, useMemo } from 'react';
import Dashboard from './components/Dashboard';
import RoomsList from './components/RoomsList';
import DevicesGrid from './components/DevicesGrid';
import { rooms as initialRooms, devices as initialDevices } from './data/mockData';
import type { Device } from './types';
import './App.css';

function App() {
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(initialRooms[0]?.id || null);
  const [devices, setDevices] = useState<Device[]>(initialDevices);

  const rooms = useMemo(() => {
    return initialRooms.map(room => ({
      ...room,
      activeDevices: devices.filter(d => d.roomId === room.id && d.isOn).length
    }));
  }, [devices]);

  const selectedRoom = rooms.find(r => r.id === selectedRoomId);
  const roomDevices = devices.filter(d => d.roomId === selectedRoomId);

  const handleDeviceToggle = (deviceId: string) => {
    setDevices(prev =>
      prev.map(device =>
        device.id === deviceId
          ? { ...device, isOn: !device.isOn }
          : device
      )
    );
  };

  return (
    <div className="app">
      <div className="container">
        <Dashboard />
        <RoomsList
          rooms={rooms}
          selectedRoomId={selectedRoomId}
          onRoomSelect={setSelectedRoomId}
        />
        {selectedRoom && (
          <DevicesGrid
            devices={roomDevices}
            roomName={selectedRoom.name}
            onDeviceToggle={handleDeviceToggle}
          />
        )}
      </div>
    </div>
  );
}

export default App;
