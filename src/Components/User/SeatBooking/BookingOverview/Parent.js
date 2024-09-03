import React, { useState } from 'react'
import Colors from "./../../../../Utilities/Styles/Colors";
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Navigation from "./../../../Boilerplate/Navigation";
import Footer from "./../../../Boilerplate/Footer";
import Milestone from "./../../../Shared/Milestone";
import CurvedTitle from "./../../../Shared/CurvedTitle";
import Details from "./Details";
import BreadcrumbLinks from "./../../../Shared/BreadcrumbLinks";
import BookingHistory from "./../../../Shared/BookingHistory";
import Loader from "./../../../../Utilities/Shared/Loader";


const Parent = () => {

    const [loader, setLoader] = useState(true)

    const loaderStatusHandler = () => {
        setLoader(false)
    }

    return (
        <HelmetProvider>
            <Loader loader={loader} />
            <Navigation />
            <BreadcrumbLinks />
            <CurvedTitle />
            <div className='container-fluid'>
                <Milestone />
            </div>
            <Details loaderStatus={() => loaderStatusHandler()} />
            <Footer />
            <BookingHistory />
            <Helmet>
                <style>{`body { background-color: ${Colors.white} }`}</style>
            </Helmet>
        </HelmetProvider>
    )
}

export default Parent