import React, { useEffect } from 'react'
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Navigation from "./../../Boilerplate/Navigation";
import BldgBackdrop from "./../../Shared/BldgBackdrop";
import Form from "./Form";
import Colors from "./../../../Utilities/Styles/Colors";
import Footer from "./../../Boilerplate/Footer";
import FloatingNotification from "./../../Shared/FloatingNotification";
import BookingHistory from "./../../Shared/BookingHistory";
import Loader from "./../../../Utilities/Shared/Loader";
import { useDispatch } from 'react-redux';

const Parent = () => {

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch({
            type: 'ACTIVE_MENU',
            payload: 'utilities'
        })
    }, [])
    

    return (
        <HelmetProvider>
            <Loader />
            <Navigation />
            <BldgBackdrop booking_type={1} />
            <Form />
            <Footer />
            <FloatingNotification/>
            <BookingHistory/>
            <Helmet>
                <style>{`body { background-color: ${Colors.whiteSolid} }`}</style>
            </Helmet>
        </HelmetProvider>
    )
}

export default Parent