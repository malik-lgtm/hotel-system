import React from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

// Website Pages
import Home from "./pages/Home";
import Hotelss from "./pages/Hotelss";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Destination from "./pages/Destination";
import Notfound from "./pages/Notfound";

// Auth Pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Dashboard
import DashboardLayout from "./pages/dashboard/DashboardLayout";
import Overview from "./pages/dashboard/Overview";
import Bookings from "./pages/dashboard/Bookings";
import Hotels from "./pages/dashboard/Hotels";
import Destinations from "./pages/dashboard/Destinations";
import Travellers from "./pages/dashboard/Travellers";
import Settings from "./pages/dashboard/Settings";

function App() {
  return (
    <Routes>

      {/* Website */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="hotelss" element={<Hotelss />} />
        <Route path="destination" element={<Destination />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Route>

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

<Route path="/hotels" element={<Hotels />} />
<Route path="/contact" element={<Contact />} />


      {/* Dashboard */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Overview />} />
        <Route path="bookings" element={<Bookings />} />
        <Route path="hotels" element={<Hotels />} />
        <Route path="destinations" element={<Destinations />} />
        <Route path="travellers" element={<Travellers />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* 404 Page */}
      <Route path="*" element={<Notfound />} />

    </Routes>
  );
}

export default App;