import './App.css';
import React, { useEffect } from 'react';

import { BrowserRouter, Routes, Route } from "react-router-dom";


// User Components
import UserWarningBannerParent from "./Components/User/WarningBanner/Parent";
import UserSeatBookingParent from "./Components/User/SeatBooking/Parent";
import UserSeatBookingOverviewParent from "./../src/Components/User/SeatBooking/BookingOverview/Parent";
import UserParkingSlotParent from "./Components/User/ParkingSlot/Parent";
import UserMeetingRoomParent from "./Components/User/MeetingRoom/Parent";


// Admin Components
import AdminSeatBookingParent from "./../src/Components/Admin/SeatBooking/Parent";
import AdminSeatBookingOverviewParent from "./../src/Components/Admin/SeatBooking/BookingOverview/Parent";
import AdminSeatBlockingParent from "./../src/Components/Admin/SeatBlocking/Parent";
import AdminSeatBlockingOverviewParent from "./../src/Components/Admin/SeatBlocking/Overview/Parent";

import AdminSeatMonitoringParent from "./../src/Components/Admin/SeatMonitoring/Parent";
import AdminMeetingRoomMonitoringParent from "./../src/Components/Admin/MeetingRoomMonitoring/Parent";
import AdminParkingMonitoringParent from "./../src/Components/Admin/ParkingMonitoring/Parent";
import AdminSeatActivationParent from "./../src/Components/Admin/SeatActivation/Parent";
import AdminMeetingRoomActivationParent from "./../src/Components/Admin/MeetingRoomActivation/Parent";
import AdminParkingActivationParent from "./../src/Components/Admin/ParkingActivation/Parent";
import AdminParkingReservationParent from "./../src/Components/Admin/ParkingReservation/Parent";


// Auth
import Login from "./Components/Auth/Login";
import SelectLogin from "./Components/Auth/SelectLogin";

// Security
import Unathorized from "./Components/Auth/Unathorized";
import AdminRoute from "./Components/Security/AdminRoute";
import ManagerRoute from "./Components/Security/ManagerRoute";
import PrivateRoutes from "./Components/Security/PrivateRoutes";
import PublicRoutes from "./Components/Security/PublicRoutes";

import Idle from "./Components/Shared/Idle";
import AdminEARoute from './Components/Security/AdminEARoute';

function App() {

  useEffect(() => {
    let getUser = localStorage.getItem('user');
    if (getUser){
      let user = JSON.parse(getUser);
      if (user.Group === 'CON') {
        window.location.href = '/unathorized';
      }
    }
  }, [])
  

  return (
    <BrowserRouter>

      <Idle/>

      <Routes>

        <Route element={<PublicRoutes />}>
          <Route path="/" element={<SelectLogin />} />
          <Route path="/manual_login" element={<Login />} />
        </Route>

        <Route path="/unathorized" element={<Unathorized />} />

        <Route element={<PrivateRoutes />}>


          {/* User */}
          <Route path="/user/warning_banner" element={<UserWarningBannerParent />} />
          <Route path="/user/seat_booking" element={<UserSeatBookingParent />} />
          <Route path="/user/seat_booking/overview/:all_bookings_id" element={<UserSeatBookingOverviewParent />} />
          <Route path="/user/history_booking/overview/:bookingType/:transID" element={<UserSeatBookingOverviewParent />} />
          <Route path="/user/meeting_room" element={<UserMeetingRoomParent />} />

          <Route element={<ManagerRoute />}>
            <Route path="/user/parking_slot" element={<UserParkingSlotParent />} />
          </Route>

          {/* Admin */}
          <Route path="/admin/seat_booking/overview/:id" element={<AdminSeatBookingOverviewParent />} />
          <Route path="/admin/seat_monitoring" element={<AdminSeatMonitoringParent />} />
          <Route path="/admin/meetingroom_monitoring" element={<AdminMeetingRoomMonitoringParent />} />
          <Route path="/admin/parking_monitoring" element={<AdminParkingMonitoringParent />} />
          {/* <Route path="/admin/seat_booking" element={<AdminSeatBookingParent />} /> */}

          {/* Admin & EA */}
          <Route element={<AdminEARoute/>}>
            <Route path="/admin/seat_booking" element={<AdminSeatBookingParent />} />
          </Route>

          {/* Admin & EA */}
          <Route element={<AdminEARoute/>}>
            <Route path="/admin/seat_booking" element={<AdminSeatBookingParent />} />
          </Route>

          <Route element={<AdminRoute />}>
            <Route path="/admin/seat_blocking" element={<AdminSeatBlockingParent />} />
            <Route path="/admin/seat_blocking/overview/:id" element={<AdminSeatBlockingOverviewParent />} />
            {/* <Route path="/admin/seat_monitoring/" element={<AdminSeatMonitoringParent />} /> */}
            <Route path="/admin/seat_activation" element={<AdminSeatActivationParent />} />
            <Route path="/admin/meetingroom_activation" element={<AdminMeetingRoomActivationParent />} />
            <Route path="/admin/parking_activation" element={<AdminParkingActivationParent />} />
            <Route path="/admin/parking_reservation" element={<AdminParkingReservationParent />} />
          </Route>

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
