"use client";

import Link from "next/link";
import React, { useState } from "react";

const Navbar = () => {
  // active button
  const [activeButton, setActiveButton] = useState("");
  // navbar items
  const navItems = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Profile",
      path: "/profile",
    },
    {
      name: "Dashboard",
      path: "/dashboard",
    },
    {
      name: "Login",
      path: "/login",
    },
  ];

  return (

    <div className="navbar bg-primary text-white px-5">

      {/* Logo */}
      <div className="flex-1">

        <h1 className="text-2xl font-bold">
          My Dashboard
        </h1>

      </div>

      {/* Dynamic Nav Links */}
      <div className="flex gap-3">

        {navItems.map((item) => (

          <Link
            key={item.name}
            href={item.path}
            onClick={() => setActiveButton(item.name)}
            className={`
              px-5
              py-2
              rounded-lg
              font-semibold
              transition-all
              duration-300

              ${
                activeButton === item.name
                  ? "bg-amber-500 text-black"
                  : "bg-white text-black hover:bg-green-500 cursor-pointer"
              }
            `}
          >

            {item.name}

          </Link>

        ))}

      </div>

    </div>

  );
};

export default Navbar;