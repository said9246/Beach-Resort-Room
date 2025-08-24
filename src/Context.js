import React, { useState, useEffect } from 'react';
import items from "./data";

const RoomContext = React.createContext();

const RoomProvider = ({ children }) => {
  const [rooms, setRooms] = useState([]);
  const [sortedRooms, setSortedRooms] = useState([]);
  const [featuredRooms, setFeaturedRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const formatData = (items) => {
      let tempItems = items.map(item => {
        let id = item.sys.id;
        let images = item.fields.images.map(image => image.fields.file.url);
        let room = { ...item.fields, images, id };
        return room;
      });
      return tempItems;
    };

    let rooms = formatData(items);
    setRooms(rooms);
    setSortedRooms(rooms);
    setFeaturedRooms(rooms.filter(room => room.featured === true));
    setLoading(false);

    // Log rooms data to console
    console.log('Formatted rooms data:', rooms);
  }, []);

  return (
    <RoomContext.Provider value={{ rooms, sortedRooms, featuredRooms, loading }}>
      {children}
    </RoomContext.Provider>
  );
}

const RoomConsumer = RoomContext.Consumer;
export { RoomProvider, RoomConsumer, RoomContext };
