import React from 'react'
import Navigation from "./../../Boilerplate/Navigation";
import BldgBackdrop from "./../../Shared/BldgBackdrop";
import Form from "./Form";
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Colors from "./../../../Utilities/Styles/Colors";
import OfficeLayout from "./../../Shared/OfficeLayout";
import Footer from "./../../Boilerplate/Footer";
// import FloatingNotification from "./../../Shared/FloatingNotification";
import BookingHistory from "./../../Shared/BookingHistory";

const Parent = () => {
    return (
        <HelmetProvider>
            <Navigation/>
            <BldgBackdrop booking_type={2}/>
            <Form/>
            <OfficeLayout/>
            <Footer/>
            {/* <FloatingNotification/> */}
            <BookingHistory/>
            <Helmet>
                <style>{`body { background-color: ${Colors.whiteSolid} }`}</style>
            </Helmet>
        </HelmetProvider>
    )
}

export default Parent