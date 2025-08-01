import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav style={{ background: "#0077cc", padding: "10px" }}>
    <Link to="/" style={{ margin: "10px", color: "white" }}>Home</Link>
    <Link to="/activities" style={{ margin: "10px", color: "white" }}>Activities</Link>
    <Link to="/accommodations" style={{ margin: "10px", color: "white" }}>Accommodations</Link>
    <Link to="/booking" style={{ margin: "10px", color: "white" }}>Booking</Link>
  </nav>
);

export default Navbar;
