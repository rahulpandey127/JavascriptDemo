import React from "react";
import { NavLink } from "react-router-dom";

const navStyle = ({ isActive }) => ({
  textDecoration: isActive ? "underline" : "none",
  fontWeight: isActive ? "bold" : "normal",
  padding: "10px 15px",
  color: isActive ? "red" : "black",
});
const Nav = () => {
  return (
    <div className="nav">
      <NavLink to="/" style={navStyle}>
        <div>Home</div>
      </NavLink>
      <NavLink to="/products" style={navStyle}>
        <div>Products</div>
      </NavLink>
      <NavLink to="carts" style={navStyle}>
        <div>Carts</div>
      </NavLink>
      <NavLink to="contact" style={navStyle}>
        <div>Contact</div>
      </NavLink>
      <NavLink to="practice" style={navStyle}>
        <div>Practice</div>
      </NavLink>
      <NavLink to="classcomponent" style={navStyle}>
        <div>Class</div>
      </NavLink>
    </div>
  );
};

export default Nav;
