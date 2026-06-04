import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";
import zoo from "../components/pictures/zoo.jpg";
function Home() {
  function showInfo() {
    alert("Name: Amr Al Ali  ID: 92330038");
  }

  return (
    <div>
      <h1>Welcome to Happy Zoo 🐾</h1>
      <div className="home">
        
        <img src={zoo} className="homeImg" alt="Zoo" />
        <div className="homeBtns">
          <Link to="/animals"><button>View Animals</button></Link>
          <button className="infoBtn" onClick={showInfo}>Display Your Name and ID</button>
          <Link to="/employees"><button>View Employees</button></Link>
        </div>
      </div>
    </div>
  );
}
export default Home;