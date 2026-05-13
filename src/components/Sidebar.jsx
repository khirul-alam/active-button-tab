"use client";
import React, { useState } from "react";

const Sidebar = () => {
  // কোন button active সেটা রাখবে
  const [activeTab, setActiveTab] = useState("Home");
  // সব menu item
  const menuItems = [
    "Home",
    "Profile",
    "Settings",
    "Analytics",
    "Messages",
    "Contact Us",
  ];
  return (
    <div className="w-64 min-h-screen bg-base-200 p-5">

      <h2 className="text-2xl font-bold mb-5">
        Sidebar
      </h2>

      <div className="flex flex-col gap-3">

        {
          menuItems.map((item) => (

            <button
              key={item}

              // click করলে active change হবে
              onClick={() => setActiveTab(item)}

              className={`
                btn justify-start

                ${
                  activeTab === item
                    ? "btn-primary text-white"
                    : "btn-ghost"
                }
              `}
            >
              {item}
            </button>

          ))
        }

      </div>
    </div>
  );
};

export default Sidebar;