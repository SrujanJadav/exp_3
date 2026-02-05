    
import { NavLink } from "react-router-dom";
import React from "react";

export default function Navbar() {
  const style = ({ isActive }) => ({
    marginRight: 15,
    color: isActive ? "yellow" : "white",
    textDecoration: "none"
  });

  return (
    <nav style={{ background: "#222", padding: 15 }}>
      <NavLink to="/" style={style}>Home</NavLink>
      <NavLink to="/about" style={style}>About</NavLink>
      <NavLink to="/products" style={style}>Products</NavLink>
      <NavLink to="/contact" style={style}>Contact</NavLink>
      <NavLink to="/dashboard" style={style}>Dashboard</NavLink>
    </nav>
  );
}
