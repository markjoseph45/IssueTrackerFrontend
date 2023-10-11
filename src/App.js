import './App.css';
import React from 'react';
import { HashRouter, BrowserRouter, Routes, Route } from "react-router-dom";

// User Components
import UserSeatBookingParent from "./Components/User/SeatBooking/Parent";
import UserSeatBookingOverviewParent from "./../src/Components/User/SeatBooking/BookingOverview/Parent";
import UserParkingSlotParent from "./Components/User/ParkingSlot/Parent";

// Admin Components
import AdminSeatBookingParent from "./../src/Components/Admin/SeatBooking/Parent";
import AdminSeatBookingOverviewParent from "./../src/Components/Admin/SeatBooking/BookingOverview/Parent";
import AdminSeatBlockingParent from "./../src/Components/Admin/SeatBlocking/Parent";

// Auth
import Login from "./Components/Auth/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />


        {/* Admin */}
        <Route path="/admin/seat_booking" element={<AdminSeatBookingParent />} />
        <Route path="/admin/seat_booking/overview/:reqDate" element={<AdminSeatBookingOverviewParent />} />
        <Route path="/admin/seat_blocking" element={<AdminSeatBlockingParent />} />


        {/* User */}
        <Route path="/user/seat_booking" element={<UserSeatBookingParent />} />
        <Route path="/user/seat_booking/overview/:reqDate" element={<UserSeatBookingOverviewParent />} />
        <Route path="/user/history_booking/overview/:bookingType/:transID" element={<UserSeatBookingOverviewParent />} />
        <Route path="/user/parking_slot" element={<UserParkingSlotParent />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;
