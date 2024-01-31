import React from 'react'
import Navigation from "./../../Boilerplate/Navigation";
import BldgBackdrop from "./../../Shared/BldgBackdrop";
import Form from "./Form";
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Colors from "./../../../Utilities/Styles/Colors";
import OfficeLayout from "./../../Shared/OfficeLayout";
import Footer from "./../../Boilerplate/Footer";
import BookingHistory from "./../../Shared/BookingHistory";
import Loader from "./../../../Utilities/Shared/Loader";

const Parent = () => {
    return (
        <HelmetProvider>
            <Loader/>
            <Navigation />
            <BldgBackdrop booking_type={3} />
            <Form />
            <OfficeLayout />
            <Footer />
            <BookingHistory />
            <Helmet>
                <style>{`body { background-color: ${Colors.whiteSolid} }`}</style>
            </Helmet>
        </HelmetProvider>
    )
}

export default Parent