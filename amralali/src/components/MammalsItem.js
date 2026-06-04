import React from "react";

function MammalsItem({ image, name, nblegs }) {
 function seeMore() {
   alert("Go to Google for more information!");
 }

 return (
   <div className="card">
     <img src={require("./pictures/" + image)} alt={name} />
     <h3>{name}</h3>
     <p>Number of Legs: {nblegs}</p>
     <button onClick={seeMore}>See More</button>
   </div>
 );
}

export default MammalsItem;