import React from 'react'
import { connect } from 'react-redux';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Styled from 'styled-components'
import Colors from "./../../../../Utilities/Styles/Colors";
import Download from "./../../../../Utilities/Images/Overview/Download.svg"
import IconsSolidClose from "./../../../../Utilities/Images/Overview/IconsSolidClose.svg"
import Bldg from "./../../../../Utilities/Images/Overview/Bldg.svg";
import TimeDetails from "./../../../Shared/TimeDetails";
import CancelBooking from "./Modals/CancelBooking";
import MarkPresent from "./Modals/MarkPresent";


const Details = (props) => {

    const markPresentModalHandler = () => {
        props.MARK_PRESENT(true)
    }

    const cancelBookingModalHandler = () => {
        props.CANCEL_BOOKING(true)
    }

    const detailsHandler = () => {
        return (
            <div className='detailsMainWrapper mb-4'>

                <div className="row">
                    <div className='col-md-8 m-auto'>
                        
                        <div className="alert alert-danger cancelledBooking" role="alert">
                            <FontAwesomeIcon icon='xmark-circle' className='fa-lg me-2' />
                            Booking request has been cancelled.
                        </div>

                        <div className="alert alert-danger cancelledBooking" role="alert">
                            <FontAwesomeIcon icon='exclamation-triangle' className='fa-lg me-2' />
                            <span className='text-dark'>Booking will be automatically cancelled in </span>
                            <strong>04:45:08</strong>
                        </div>

                        <div className="alert alert-success successBooking" role="alert">
                            <FontAwesomeIcon icon='check-circle' className='fa-lg me-2' />
                            <span className='text-dark'>Lorem, ipsum dolor sit amet consectetur adipis</span>
                        </div>

                    </div>
                </div>
                
                
                <TimeDetails/>

                <div className="row ReservationDetails">
                    <div className='col-md-8 m-auto'>

                        <div className="box">
                            <div className="boxBorder">
                                <div className='row RowDownload'>
                                    <div className='col-sm-12 col-md-4'>
                                        <h5>Reservation details</h5>
                                    </div>
                                    <div className='col-sm-12 col-md text-end DownloadBtnWrapper'>

                                        <button className='btn me-2'>
                                            <img src={Download} alt="" />
                                            <span className='ms-2'>Download</span>
                                        </button>

                                        <button className='btn me-2' onClick={() => cancelBookingModalHandler()}>
                                            <img src={IconsSolidClose} alt="" />
                                            <span className='ms-2'>Cancel booking</span>
                                        </button>

                                        <button className='btn markPresent' onClick={() => markPresentModalHandler()}>
                                            <FontAwesomeIcon icon='check' className='' />
                                            <span className='ms-2'>Mark yourself present</span>
                                        </button>

                                        {/* <button className='btn leavingOffice'>
                                            <FontAwesomeIcon icon='check' className='' />
                                            <span className='ms-2'>I am leaving the office</span>
                                        </button> */}

                                    </div>
                                </div>
                            </div>
                            <div className="scoop scoop3"></div>
                            <div className="scoop scoop4"></div>
                        </div>
                    </div>
                </div>

                <div className="row EmployeeDetails">
                    <div className='col-md-8 m-auto'>
                        <div className="box">
                            <div className="boxBorder">
                                <div className='row RowDownload'>
                                    <div className='row mb-4'>
                                        <div className='col-12'>
                                            <h5>Employee details</h5>
                                        </div>
                                    </div>
                                    <div className='row'>
                                        <div className='col'>
                                            <span className='text-secondary'>Employee name:</span>
                                            <p className='detailValue'>Mark Joseph Dagami</p>

                                            <span className='text-secondary'>Department:</span>
                                            <p className='detailValue'>Digital Solutions Development</p>
                                        </div>
                                        <div className='col'>
                                            <span className='text-secondary'>Position:</span>
                                            <p className='detailValue'>Senior Associate</p>
                                        </div>
                                        <div className='col'>
                                            <span className='text-secondary'>Line of Service:</span>
                                            <p className='detailValue'>Internal Firm Services</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="scoop scoop1"></div>
                            <div className="scoop scoop2"></div>
                            <div className="scoop scoop3"></div>
                            <div className="scoop scoop4"></div>
                        </div>
                    </div>
                </div>


                <div className="row SeatReservation">
                    <div className='col-md-8 m-auto'>
                        <div className="box">
                            <div className="boxBorder">
                                <div className='row RowDownload'>
                                    <div className='row m-0 mb-4'>
                                        <div className='col-12'>
                                            <h5>Seat reservation</h5>
                                        </div>
                                    </div>
                                    <div className='row m-0 mb-5'>
                                        <div className='col SeatInfo'>
                                            <div className='BookingIcon'>
                                                <img src={Bldg} alt="" />
                                            </div>
                                            <div className='BookingNumberWrapper'>
                                                <p className='text-secondary'>Reservation booking number</p>
                                                <strong>HT20000G</strong>
                                            </div>
                                        </div>
                                        <div className='col'>
                                            <div>
                                                <span className='me-2 text-secondary'>Office location:</span>
                                                <strong>PwC BSP Ortigas</strong>
                                            </div>
                                            <div>
                                                <span className='me-2 text-secondary'>Seat location:</span>
                                                <strong>Digital Solutions Development</strong>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='row m-0 align-items-center'>
                                        <div className='col'>
                                            <div className='CalendarWrapper'>
                                                <div className='DateWrapper  me-4'>
                                                    <span className='month'>MAY</span>
                                                    <span className='day'>26</span>
                                                </div>
                                                <div className='TimeWrapper'>
                                                    <div className='StartTime'>
                                                        <small>Start time</small>
                                                        <div className='FullTimeWrapper'>
                                                            <strong className='me-1 TimeText'>07:54</strong>
                                                            <small>AM</small>
                                                        </div>
                                                    </div>
                                                    <div className='DividerLine'>
                                                        <hr />
                                                    </div>
                                                    <div className='EndTime'>
                                                        <small>End time</small>
                                                        <div className='FullTimeWrapper'>
                                                            <strong className='me-1 TimeText'>10:34</strong>
                                                            <small>PM</small>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='col'>
                                            <div>
                                                <span className='me-2 text-secondary d-block'>Seat number:</span>
                                                <strong>MKHDSAD32109371</strong>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                            <div className="scoop scoop1"></div>
                            <div className="scoop scoop2"></div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }


    return (
        <MainWrapper className='container-fluid mb-5'>
            <div className='container'>

                <CancelBooking/>
                <MarkPresent/>

                <div className='row mb-5 mt-5'>
                    <h3>Booking details</h3>
                    <p>
                        Below are the details of your reservation, note that during the reserved date you are required to mark 
                        yourself present up until 1 hour after your reserved start time, <br /> 
                        if unable to comply the reservation will be cancelled.
                    </p>
                </div>

                {detailsHandler()}

            </div>
        </MainWrapper>
    )
}

const mapStateToProps = (state, ownProps) => {
    return {
        markPresent: state.seat_booking_overview.markPresent,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        MARK_PRESENT: (data) => dispatch({
            type: "MARK_PRESENT",
            payload: data
        }),
        CANCEL_BOOKING: (data) => dispatch({
            type: "CANCEL_BOOKING",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Details)

const MainWrapper = Styled.div`
    .box {
        position: relative;
        overflow: hidden;
    }
    .boxBorder {
        height: 100%;
        width: 100%;
        position: absolute;
        border: 1px solid ${Colors.gray};
        transition: border 300ms ease;
    }
    .scoop {
        background: ${Colors.white};
        border: 1px solid ${Colors.gray};
        position: absolute;
        border-radius: 50%;
        height: 40px;
        width: 40px;
        transition: border 300ms ease;
    }
    .scoop1 {
        left: -20px;
        top: -20px;
    }
    .scoop2 {
        right: -20px;
        top: -20px;
    }
    .scoop3 {
        left: -20px;
        bottom: -20px;
    }
    .scoop4 {
        right: -20px;
        bottom: -20px;
    }
    .RowDownload{
        padding: 2rem;
        .DownloadBtnWrapper{
            button{
                background: ${Colors.porcelain};
                border-radius: 4px;
            }
            .markPresent, .leavingOffice{
                background: ${Colors.grenadier};
                color: ${Colors.white};
            }
        }
    }
    .detailsMainWrapper{
        .cancelledBooking{
            background-color: ${Colors.vistaWhite};
            border: 1px solid ${Colors.redSolid};
            color: ${Colors.redSolid};
        }
        .successBooking{
            border: 1px solid ${Colors.irishGreen};
            background: ${Colors.honeyDew};
            .fa-circle-check{
                color: ${Colors.irishGreen};
            }
        }
    }
    .accordionContainer{
        .accordionWrapper{
            display: flex;
            justify-content: space-between;
            align-items: center;
            strong{
                font-size: 20px;
            }
            div{
                width: 100%;
                hr{
                    border-top: 2px solid ${Colors.muted};
                }
            }
            button{
                background: ${Colors.charlestonGreen};
                color: ${Colors.white};
                border-radius: 50%;
                height: 27px;
                width: 27px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
        }
    }
    .ReservationDetails{
        @media only screen and (min-width: 600px) {
            .box {
                height: 105px;
            }
        }
        @media only screen and (max-width: 600px) {
            .box {
                height: 150px;
            }
        }
        .RowDownload{
            display: flex;
            align-items: center;
        }
        .boxBorder{
            border-bottom: none;
            border-top-left-radius: 15px;
            border-top-right-radius: 15px;
            background-image: linear-gradient(to right, #ccc 50%, rgba(255, 255, 255, 0) 0%);
            background-position: bottom;
            background-size: 7px 2px;
            background-repeat: repeat-x;
        }
    }
    .EmployeeDetails{
        @media only screen and (min-width: 600px) {
            .box {
                height: 250px;
            }
        }
        @media only screen and (max-width: 600px) {
            .box {
                height: 350px;
            }
        }
        .detailValue{
            font-weight: 700;
            color: ${Colors.dune};
        }
        .boxBorder{
            border-top: none;
            border-bottom: none;
            background-image: linear-gradient(to right, #ccc 50%, rgba(255, 255, 255, 0) 0%);
            background-position: bottom;
            background-size: 7px 2px;
            background-repeat: repeat-x;
        }
    }
    .SeatReservation{
        @media only screen and (min-width: 600px) {
            .box {
                height: 315px;
            }
        }
        @media only screen and (max-width: 600px) {
            .box {
                height: 430px;
            }
        }
        
        .boxBorder{
            border-top: none;
            border-bottom-left-radius: 15px;
            border-bottom-right-radius: 15px;
        }
        .SeatInfo{
            display: flex;
            align-items: center;
            .BookingIcon{
                margin-right: 20px;
            }
            .BookingNumberWrapper{
                p{
                    margin: 0;
                }
                strong{
                    font-size: 20px;
                }
            }
        }
        .CalendarWrapper{
            display: flex;
            border-right: 1px solid ${Colors.gray};
            .DateWrapper{
                display: flex;
                flex-direction: column;
                align-items: center;
                .month{
                    background: ${Colors.grenadier};
                    padding: 10px 20px;
                    border-top-left-radius: 10px;
                    border-top-right-radius: 10px;
                    font-weight: 600;
                    color: ${Colors.white};
                }
                .day{
                    border: 1px solid ${Colors.gray};;
                    padding: 8px 25px;
                    border-bottom-left-radius: 10px;
                    border-bottom-right-radius: 10px;
                    font-weight: 700;
                    font-size: 20px;
                }
            }
            .TimeWrapper{
                display: flex;
                align-items: center;
                .FullTimeWrapper{
                    display: flex;
                    align-items: center;
                    .TimeText{
                        font-size: 18px;
                    }
                }
                .DividerLine{
                    margin-left: 10px;
                    margin-right: 10px;
                    hr{
                        width: 50px;
                    }
                }
            }
        }
    }
`