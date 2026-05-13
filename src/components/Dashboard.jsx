"use client";

import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const Dashboard = () => {
  return (

    <div>

      <Navbar />

      <div className="flex">

        <Sidebar />

        <div className="flex-1 p-10">
          <h1 className="text-4xl font-bold">
            Dashboard Content
          </h1>

          <p className="mt-5">
            Click sidebar buttons to see active state.
          </p>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;