import React, { useEffect } from 'react'
import PwC from "./../../Utilities/Images/PwCLogo/logo4.png";
import { connect } from 'react-redux';

const Unathorized = (props) => {

    const refreshPage = () => {
        // window.history.pushState("", "", window.origin);
        window.location.href = window.origin;
    }

    useEffect(() => {
        props.CLEAR()
    }, [])
    
    return (
        <div className="container">
            <div className="row justify-content-md-center align-items-center">
                <div className="col col-md-7 mt-5 text-center" style={{ padding: '90px', height: '400px' }}>

                    <img src={PwC} className="img-responsive" style={{ width: '200px' }} alt='' />

                    <div className="row justify-content-md-center mt-5 mb-3">
                        <h3 className="text-uppercase">Unathorized access.</h3>
                    </div>

                    <button className='btn btn-outline-dark' onClick={refreshPage}>
                        Go to Login Page
                    </button>

                </div>
            </div>
        </div>
    )
}


const mapDispatchToProps = (dispatch) => {
    return {
        CLEAR: (data) => dispatch({
            type: "CLEAR"
        }),
    }
}

export default connect(null, mapDispatchToProps)(Unathorized)