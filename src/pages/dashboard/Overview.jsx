import React from "react";
import Navbar from "../../components/Common/Navbar";
import StatusOverview from "../../components/Dashboard/StatusOverview";
import RevenueChart from "../../components/Dashboard/RevenueChart";
import BookingsTable from "../../components/Dashboard/BookingsTable";
import UpcomingTrips from "../../components/Dashboard/UpcomingTrips";
import Footer from "../../components/Common/Footer";
export default function Overview() {
  return (
    <>
    <Navbar/>
      <StatusOverview />
      <RevenueChart />
      <BookingsTable />
      <UpcomingTrips />
      <Footer/>
    </>
  );
}