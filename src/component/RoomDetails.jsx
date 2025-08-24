import React from 'react';
import defaultImg from '../assets/images/room-1.jpeg';
import { Link } from 'react-router-dom';

const RoomDetails = ({ room }) => {
  if (!room) {
    return <p>Room data is not available</p>;
  }

  const { name, slug, images = [defaultImg], price } = room;

  return (
    <article className='room'>
      <div className="img-container">
        <img src={images[0]} alt={`${name} image`} />
        <div className="price-top">
          <h6>${price}</h6>
          <p>per night</p>
        </div>
        <Link to={`/rooms/${slug}`} className='btn-primary room-link'>
          features
        </Link>
      </div>
      <p className='room-info'>{name}</p>
    </article>
  );
}

export default RoomDetails;
