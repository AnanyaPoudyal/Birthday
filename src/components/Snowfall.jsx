// src/components/Snowfall.jsx
import React, { useEffect, useState } from "react";
import "./Snowfall.css";

export default function Snowfall({ count = 100 }) {
  const [flakes, setFlakes] = useState([]);

  useEffect(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        id: i,
        style: {
          left: Math.random() * 100 + "vw",
          animationDuration: 5 + Math.random() * 5 + "s",
          animationDelay: Math.random() * 5 + "s",
          fontSize: 8 + Math.random() * 10 + "px",
          opacity: 0.5 + Math.random() * 0.5,
        },
      });
    }
    setFlakes(temp);
  }, [count]);

  return (
    <div className="snowfall">
      {flakes.map((flake) => (
        <div key={flake.id} className="flake" style={flake.style}>
          ❄️
        </div>
      ))}
    </div>
  );
}
