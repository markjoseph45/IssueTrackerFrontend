import React from 'react'
import Colors from "./../../../../Utilities/Styles/Colors";
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Navigation from "./../../../Boilerplate/Navigation";
import Footer from "./../../../Boilerplate/Footer";
import Milestone from "./../../../Shared/Milestone";
import CurvedTitle from "./../../../Shared/CurvedTitle";
import Details from "./Details";
import BreadcrumbLinks from "./../../../Shared/BreadcrumbLinks";
import FloatingNotification from "./../../../Shared/FloatingNotification";
import BookingHistory from "./../../../Shared/BookingHistory";

const Parent = () => {
    return (
        <HelmetProvider>
            <Navigation />
            <BreadcrumbLinks/>
            <CurvedTitle />
            <div className='container-fluid'>
                <Milestone />
            </div>
            <Details />
            <Footer />
            <FloatingNotification/>
            <BookingHistory/>
            <Helmet>
                <style>{`body { background-color: ${Colors.white} }`}</style>
            </Helmet>
        </HelmetProvider>
    )
}

export default Parent