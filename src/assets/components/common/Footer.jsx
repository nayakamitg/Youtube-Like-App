import { CirclePlus, CircleUser, Home, Plus, User } from "lucide-react";
import React from "react";
import { NavLink } from "react-router";

const Footer = () => {
  return (
    <>
      <div className="footer container-fluid position-fixed bottom-0 d-flex justify-content-between align-items-center px-4">
        <NavLink to="/"  className="d-flex flex-column align-items-center text-dark text-decoration-none">
          <Home className="text-datk" />
          <span style={{ fontSize: "14px" }}>Home</span>
        </NavLink>
        <NavLink to="/post" className="d-flex flex-column align-items-center text-dark text-decoration-none">
          <CirclePlus className="text-datk" />
          <span style={{ fontSize: "14px" }}>New Post</span>
        </NavLink>
        <NavLink to="/profile" className="d-flex flex-column align-items-center text-dark text-decoration-none">
          <CircleUser className="text-datk" />
          <span style={{ fontSize: "14px" }}>Profile</span>
        </NavLink>
      </div>
    </>
  );
};

export default Footer;
