import React from 'react'
import PwCLogo from "./../../Utilities/Images/PwCLogo/logo3.png";
import Styled from "styled-components";
import Colors from "./../../Utilities/Styles/Colors";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { connect } from 'react-redux';
import { Link, useLocation } from "react-router-dom";
import { checkUser } from "./../Security/AuthUser";

const Navigation = (props) => {

    const historyModalHandler = (e) => {
        e.preventDefault();
        props.HISTORY_MODAL(true);
    }

    const submitSignout = () => {
        // Clean localstorage
        window.localStorage.clear()
        window.location.replace("https://login.microsoftonline.com/common/oauth2/v2.0/logout?post_logout_redirect_uri=https://hotelingph-stage.asia.pwcinternal.com");
    }

    // need to clean this, start
    let getUser = JSON.parse(localStorage.getItem('user'));
    let getUserFullname = `${getUser.first_name} ${getUser.family_name}`;
    let getUserIcon = `${getUser.first_name.charAt(0) + getUser.family_name.charAt(0)}`
    // need to clean this, end

    
    // Get pathname
    const location = useLocation()
    // Bold HOME if active
    const isActive = (pathname) => {
        return location.pathname === pathname ? 'nav-link active' : 'nav-link'
    }

    const homeActiveHandler = (pathname) => {
        if (checkUser().Group === 'BWN'){
            return 'nav-link active';
        }else{
            return location.pathname === pathname ? 'nav-link active' : 'nav-link'
        }
    }

    const homeLinkHandler = () => {
        if (checkUser().Group === 'BWN') {
            return '/user/meeting_room';
        } else {
            return '/user/seat_booking';
        }
    }


    return (
            <NavWrapper className="navbar navbar-expand-lg navbar-light bg-light">
                <div className="container containerNav">

                    <div className="navbar-brand">
                        <img src={PwCLogo} alt="" className="d-inline-block align-text-top me-2"/>
                        <span className='d-none d-sm-block'>Reservation Management System</span>
                    </div>

                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarSupportedContent">

                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0 d-sm-block d-md-flex align-items-md-center">
                            <li className="nav-item nav-item--dnone">
                                <a className={homeActiveHandler('/user/seat_booking')} aria-current="page" href={homeLinkHandler()}>Home</a>
                            </li>
                            <li className="nav-item nav-item--dnone">
                                <a className="nav-link" aria-current="page" href="history"
                                onClick={(e) => historyModalHandler(e)}>Booking history</a>
                            </li>
                            <li className="nav-item dropdown helpWrapper">
                                <div className="nav-link" data-bs-toggle="dropdown">
                                    <span>Help</span>
                                </div>
                                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuClickableOutside">
                                    <a className="dropdown-item" target='_blank' rel="noreferrer" href="https://drive.google.com/file/d/1YHdcwOBmPU6XQYNIMg8DZxU8MJHHgGCV/view">Quick Reference Card</a>
                                    <a className="dropdown-item" target='_blank' rel="noreferrer" href="https://drive.google.com/file/d/125RA6Hh8MtmwkSwNVUVU5WxW8gy_KJP3/view">Manual (Users)</a>
                                    <a className="dropdown-item" target='_blank' rel="noreferrer" href="https://drive.google.com/file/d/1DxU8ib59Y53pLTIkRNfgfVpa4BdxZOBh/view">Manual (Admin)</a>
                                </ul>
                            </li>
                            <div className="vr ms-4 me-4 d-none d-sm-block"></div>
                            <li className="nav-item dropdown profileWrapper">
                                <div className="nav-link" id="profileMenu" data-bs-toggle="dropdown">
                                    <button className='btn profileMenu me-2'>
                                    {getUserIcon}
                                    </button>
                                    <FontAwesomeIcon icon="angle-down" />
                                </div>
                                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuClickableOutside">
                                    <div>
                                        <div className='profileDivWrapper'>
                                            <div className='nameWrapper'>
                                                <div className='circleIntial mb-4'>
                                                    <p className='textInitial'>{getUserIcon}</p>
                                                </div>
                                                <p className='textName'>{getUserFullname}</p>
                                            </div>
                                        </div>
                                        <div className='signOutWrapper'>
                                            <button className='btn' type='submit' onClick={submitSignout}>
                                                <FontAwesomeIcon icon="right-from-bracket" className='me-2'/>
                                                Sign out
                                            </button>
                                        </div>
                                        {/* <div className='termsNConditions'>
                                            <span>Privacy policy</span>
                                            <span className='dot ms-2 me-2'></span>
                                            <span>Terms and conditions</span>
                                        </div> */}
                                    </div>
                                </ul>
                            </li>
                        </ul>

                    </div>
                </div>
            </NavWrapper>
    )
}

const mapStateToProps = (state, ownProps) => {
    return {
        // modalStatus: state.shared.modalStatus,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        HISTORY_MODAL: (data) => dispatch({
            type: "HISTORY_MODAL",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Navigation)


const NavWrapper = Styled.nav`
        top: 0;
        position: fixed;
        width: 100%;
        z-index: 9999;
    
    /* padding: 0; */
    .navbar-brand{
        display: flex;
        align-items: end;
        img{
            width: 60px;
        }
    }
    .helpWrapper{
        span{
            &:hover{
                cursor: pointer;
            }
        }
    }
    .navbar-nav{
        .nav-link{
            color: ${Colors.black};
            &.active{
                /* color: ${Colors.darkPastelRed}; */
                font-weight: 700;
            }
        }
    }
    .containerNav {
        max-width: 95%;
    }
    .profileWrapper{
        #profileMenu{
            &:hover{
                cursor: pointer;
            }
        }
        .profileMenu{
            background: ${Colors.darkPastelRed};
            border-radius: 50%;
            color: ${Colors.white};
            text-align: center;
            padding: 0;
            width: 42px;
            height: 40px;
        }
        .dropdown-menu{
            min-width: 15rem;
            width: 358px;
            height: 294px;
            right: 0px;
            top: 64px;
        }
        .profileDivWrapper{
            border-bottom:2px solid #efefef;

            .nameWrapper{
                text-align: center;
                padding-top: 42px;
                padding-bottom: 15px;
                .circleIntial{
                    .textInitial{
                        background: ${Colors.darkPastelRed};
                        color: ${Colors.white};
                        font-size: 26px;
                        width: 70px;
                        height: 70px;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        margin: auto;
                    }
                }
                p.textName{
                    font-weight: 600;
                }
            }
        }
        .signOutWrapper{
            text-align: center;
            padding: 25px;
            button{
                width: 167px;
                height: 43px;
                background: ${Colors.white};
                color: ${Colors.blackCow};
                border: 1px solid ${Colors.gray};
            }
        }
        .termsNConditions{
            font-size: 12px;
            text-align: center;
            padding-top: 10px;
            color: ${Colors.muted};
            .dot {
                height: 5px;
                width: 5px;
                background-color: ${Colors.muted};
                border-radius: 50%;
                display: inline-block;
            }
        }
    }
    .vr{
        height: 30px;
        margin: auto;
    }

    @media only screen and (max-width: 600px) {
        .profileWrapper{
            .dropdown-menu{
                width: 100%;
            }
        }
    }
`