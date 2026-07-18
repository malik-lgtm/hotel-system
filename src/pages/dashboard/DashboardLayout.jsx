import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../../components/Dashboard/Sidebar";
import Topbar from "../../components/Dashboard/Topbar";

export default function DashboardLayout() {
  return (
    <div style={{ display: "flex", backgroundColor: "#F6F2E9", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500;600&display=swap');
        body, p, span, td, th, button, input { font-family: 'Jost', sans-serif; }
      `}</style>

      <Sidebar />

      <main style={{ flex: 1, minWidth: 0 }}>
        <Topbar />
        <Outlet />
      </main>
    </div>
  );
}