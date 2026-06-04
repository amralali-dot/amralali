import React from "react";

function BirdsItem({ image, name, canfly }) {
  function seeMore() {
    alert("Go to Google for more information!");
  }

  return (
    <div className="card">
      
   <img src={require("./pictures/" + image)} alt={name} />
      <h3>{name}</h3>
      <p>{canfly ? "Can Fly" : "Cannot Fly"}</p>
      <button onClick={seeMore}>See More</button>
    </div>
  );
}

export default BirdsItem;