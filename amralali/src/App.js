import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Home from "./pages/Home";
import Animals from "./pages/Animals";
import Employees from "./pages/Employees";


import "./App.css";

function App() {
  return (
    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/animals" element={<Animals />} />
        <Route path="/employees" element={<Employees />} />
       
        
        
      </Routes>

     

    </Router>
  );
}

export default App;