import React from 'react'
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Navigation from "./../../Boilerplate/Navigation";
import BldgBackdrop from "./../../Shared/BldgBackdrop";
import Form from "./Form";
import Colors from "./../../../Utilities/Styles/Colors";
import Footer from "./../../Boilerplate/Footer";

const Parent = () => {
    return (
        <HelmetProvider>
            <Navigation />
            <BldgBackdrop booking_type={2} />
            <Form />
            <Footer />
            <Helmet>
                <style>{`body { background-color: ${Colors.whiteSolid} }`}</style>
            </Helmet>
        </HelmetProvider>
    )
}

export default Parent