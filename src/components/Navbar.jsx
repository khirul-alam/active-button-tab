"use client";

import Link from "next/link";
import React, { useState } from "react";

const Navbar = () => {

  // active nav
  const [activeButton, setActiveButton] = useState("Home");

  // dark mode state
  const [theme, setTheme] = useState("light");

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

  // dark mode toggle
  const handleTheme = () => {

    const newTheme = theme === "light"
      ? "dark"
      : "light";

    setTheme(newTheme);

    document
      .querySelector("html")
      .setAttribute("data-theme", newTheme);
  };

  return (

    <div className="navbar bg-primary text-primary-content px-5">

      {/* Logo */}
      <div className="flex-1">

        <h1 className="text-2xl font-bold">
          ActiveUI
        </h1>

      </div>

      {/* Nav Items */}
      <div className="flex gap-3 items-center">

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
                  : "bg-base-100 text-base-content hover:bg-base-300"
              }
            `}
          >

            {item.name}

          </Link>

        ))}

        {/* Dark Mode Button */}
        <button
          onClick={handleTheme}
          className="btn btn-secondary"
        >

          {
            theme === "light"
              ? "Dark"
              : "Light"
          }

        </button>

      </div>

    </div>
  );
};

export default Navbar;