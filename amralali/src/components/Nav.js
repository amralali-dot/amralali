import React from "react";
import { Link } from "react-router-dom";
import "../styles/Nav.css";

function Nav() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/animals">Animals</Link>
      <Link to="/employees">Employees</Link>
     
    </nav>
  );
}

export default Nav;