import React, { useContext } from 'react';
import { RoomContext } from '../Context';
import Title from './Title';
import Room from '../component/RoomDetails'; // Correct path to RoomDetails component
import Loading from './Loading';

const FeatureRooms = () => {
  const { featuredRooms, loading } = useContext(RoomContext);

  // Map through featuredRooms only once
  const featuredRoomElements = featuredRooms.map(room => (
    <Room key={room.id} room={room} />
  ));
  

  return (
    <section className="featured-rooms">
      <Title title="Featured Rooms" />
      <div className="featured-rooms-center">
        {loading ? <Loading /> : featuredRoomElements}
      </div>
    </section>
  );
}

export default FeatureRooms;
