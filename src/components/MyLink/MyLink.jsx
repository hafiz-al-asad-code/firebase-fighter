import React from "react";
import { NavLink } from "react-router";

const MyLink = ({ to, children }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive ? "text-purple-500" : "font-semibold"
      }
    >
      {children}
    </NavLink>
  );
};

export default MyLink;
