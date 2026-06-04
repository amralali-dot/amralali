import React, { useState } from "react";

import MammalsItem from "../components/MammalsItem";
import BirdsList from "../data/BirdsList";
import MammalsList from "../data/MammalsList";
import "../styles/Animals.css";
import BirdsItem from "../components/BirdsItem";

function Animals() {
  const [show, setShow] = useState("birds");

  return (
    <div>
      <h1>Animals Section 🐾</h1>

      <button onClick={() => setShow("birds")}>Birds</button>
      <button onClick={() => setShow("mammals")}>Mammals</button>

      {show === "birds" && (
        <div className="section">
          {BirdsList.map((bird, index) => (
            <BirdsItem
              key={index}
              image={bird.image}
              name={bird.name}
              canfly={bird.canfly}
            />
          ))}
        </div>
      )}

      {show === "mammals" && (
        <div className="section">
          {MammalsList.map((mammal, index) => (
            <MammalsItem
              key={index}
              image={mammal.image}
              name={mammal.name}
              nblegs={mammal.nblegs}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Animals;