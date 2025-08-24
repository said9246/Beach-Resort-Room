import React, { useState } from 'react';
import { FaBeer, FaCocktail, FaHiking, FaShuttleVan } from "react-icons/fa";
import Title from "./Title.jsx";

const Services = () => {
  const [services] = useState([
    {
      icon: <FaCocktail />,
      title: "Free Cocktails",
      info: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Magni corporis.'
    },{
      icon: <FaHiking />,
      title: "Endless Hiking",
      info: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Magni corporis.'
    },{
      icon: <FaShuttleVan />,
      title: "Free Shuttle",
      info: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Magni corporis.'
    },
    {
      icon: <FaBeer />,
      title: "Strongest Beer",
      info: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Magni corporis.'
    }
  ]);

  return (
    <div>
      <Title title="Services" />
      <div className="services-center">
        {services.map((item, index) => {
          return (
            <article key={index} className="service">
              <span>{item.icon}</span>
              <h6>{item.title}</h6>
              <p>{item.info}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default Services;
