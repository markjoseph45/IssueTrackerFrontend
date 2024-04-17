import React, { useState, useEffect } from 'react'
import { _pwcLogin } from "./../../Store/Actions/Auth/PwCIdentityActions";
import { Link } from "react-router-dom";
import { connect } from 'react-redux';
import { checkUser } from "./../Security/AuthUser";

const SelectLogin = (props) => {

    const pwcIdentity = false;

    const PwcIdentityHandler = () => {
        let url = 'https://reservationmanagementsystem.ph.pwcinternal.com';
        let query = window.location.search;
        let params = new URLSearchParams(query);
        let code = params.get("code") || localStorage.getItem("code");
        let codeStatus = [undefined, "", null, "null"];

        if (codeStatus.includes(code)) { // initial load and no code
            localStorage.clear();

            let clientID = 'urn:reservationmanagementsystem.ph.pwcinternal.com';
            let redirectURI = 'https%3A%2F%2Freservationmanagementsystem.ph.pwcinternal.com';
            window.location.replace(`https://login.pwc.com/openam/oauth2/authorize?response_type=code&state=A763B2&client_id=${clientID}&redirect_uri=${redirectURI}&scope=profile+openid+email`)
        } else {
            localStorage.setItem("code", code);
            props._pwcLogin(code)
                .then(res => {
                    window.history.pushState("", "", url);
                    if (res.data.passed) {
                        localStorage.setItem('token', res.data.result.token);
                        localStorage.setItem('user', JSON.stringify(res.data.result.user));
                        window.location.href = '/user/warning_banner';
                    } else {
                        window.location.href = '/unathorized';
                    }
                })
        }
    }

    useEffect(() => {
        if (pwcIdentity && !checkUser()){ // no login session
            PwcIdentityHandler();
        }
    }, [])
    

  return (
    <div className='container pt-5'>
        <h2 className='text-center'>Hoteling Login - Test prod</h2>
        <div className='row justify-content-md-center pt-5'>
            <div className='col-md-4 text-center'>
                <button className='btn btn-dark'>
                    PwC Identity Login
                </button>
            </div>
            <div className='col-md-4 text-center'>
                <Link to={'/manual_login'} className='btn btn-danger'>
                    Manual Login
                </Link>
            </div>
        </div>
    </div>
  )
}


const mapStateToProps = (state, ownProps) => {
    return {
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _pwcLogin: (data) => dispatch(
            _pwcLogin(data)
        ),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(SelectLogin)