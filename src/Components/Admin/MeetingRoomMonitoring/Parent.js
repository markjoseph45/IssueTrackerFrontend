import React from 'react'
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Navigation from "./../../Boilerplate/Navigation";
import BldgBackdrop from "./../../Shared/BldgBackdrop";
import Form from "./Form";
import Colors from "./../../../Utilities/Styles/Colors";
import Footer from "./../../Boilerplate/Footer";
import BookingHistory from "./../../Shared/BookingHistory";
import FloatingNotification from "./../../Shared/FloatingNotification";
import Loader from "./../../../Utilities/Shared/Loader";

const Parent = () => {
    return (
        <HelmetProvider>
            <Loader />
            <Navigation />
            <BldgBackdrop booking_type={3} />
            <Form />
            <Footer />
            <FloatingNotification/>
            <BookingHistory/>
            <Helmet>
                <style>{`
                body { background-color: ${Colors.whiteSolid} }
                .container { max-width: 1710px;}
                `}</style>
            </Helmet>
        </HelmetProvider>
    )
}

export default Parent