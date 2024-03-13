import React from 'react'
// import Navigation from "./../../Boilerplate/Navigation";
// import BldgBackdrop from "./../../Shared/BldgBackdrop";
// import Form from "./Form";
import { Helmet, HelmetProvider } from 'react-helmet-async';
// import Colors from "./../../../Utilities/Styles/Colors";
// import Footer from "./../../Boilerplate/Footer";
// import FloatingNotification from "./../../Shared/FloatingNotification";
// import BookingHistory from "./../../Shared/BookingHistory";
// import Loader from "./../../../Utilities/Shared/Loader";

import Colors from "./../../../Utilities/Styles/Colors";
// import Loader from "../../../Utilities/Shared/Loader";
import Navigation from "./../../Boilerplate/Navigation";
import Banner from './Banner';

const Parent = () => {
    return (
        <HelmetProvider>
            {/* <Loader/> */}
            <Navigation  />
            <Banner/>
            <Helmet>
                <style>{`
                body { background-color: ${Colors.whiteSolid}}
                .nav-item--dnone, .vr { display: none;}
                .navbar {height: 87px;}
                `}</style>
            </Helmet>
        </HelmetProvider>
  )
}

export default Parent