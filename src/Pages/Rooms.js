import React, { useContext } from 'react';
import { RoomContext } from '../Context';
import RoomDetails from '../component/RoomDetails'; // Ensure the correct import path
import Loading from '../component/Loading'; // Ensure the correct import path
import Header from '../component/Header';

const Rooms = () => {
  const { rooms, loading } = useContext(RoomContext);

  if (loading) {
    return <Loading />;
  }

  if (!rooms.length) {
    return <p>No rooms available</p>;
  }

  return (
    <div>
      <Header/>
      <h1>All Rooms</h1>
      {rooms.map(room => (
        <RoomDetails key={room.id} room={room} />
      ))}
    </div>
  );
}

export default Rooms;
