import React, { useState, useEffect, useRef } from 'react'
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
import { bookingCancellation, bookingOverviewList, userInformation } from '../../../../Store/Actions/User/OverviewActions';
import moment from "moment";
import Countdown, { zeroPad } from "react-countdown";
import { useParams } from "react-router-dom";


const mileStone = [
    {
        circle_display: 1,
        text: 'Request form',
        status: 'active',
    },
    {
        circle_display: 2,
        text: 'Booking confirmed',
        status: 'active',
    },
    {
        circle_display: 3,
        text: 'Completed',
        status: 'inactive',
    }
];


const Details = (props) => {

    // const windowWidth = useRef(window.innerWidth);
    // const windowHeight = useRef(window.innerHeight);

    // console.log('width: ', windowWidth.current);
    // console.log('height: ', windowHeight.current);

    const { cancelData, seatData, markPresentData } = props;

    const { reqDate } = useParams()

    const [overviewList, setOverviewList] = useState([])
    const [userInfo, setUserInfo] = useState({})
    const [markPresentItem, setMarkPresentItem] = useState({})
    const [canceltItem, setCancelItem] = useState({})

    // Start Handlers
    const markPresentModalHandler = (item) => {
        setMarkPresentItem(item)
        props.MARK_PRESENT(true)
        props.MARK_PRESENT_DATA({
            ...markPresentData,
            bookingType: item.BookingType,
            transID: item.TransID,
        })
    }

    const cancelBookingModalHandler = (item) => {
        setCancelItem(item)
        props.CANCEL_DATA({
            ...cancelData,
            bookingType: item.BookingType,
            transID: item.TransID,
        })
        props.CANCEL_BOOKING(true)
    }


    const bookingTypeHandler = (BookingType) => {
        switch (BookingType) {
            case 'PRK':
                return 'Parking reservation'
            case 'MTR':
                return 'Meeting room reservation'
            default:
                return 'Seat reservation'
        }
    }


    // Renderer callback with condition
    const rendererProp = ({ hours, minutes, seconds, completed }, props) => {
        if (completed) {
            // Render a complete state
            autoCancel(props)
        } else {
            // Render a countdown
            return (
                <span>
                    {zeroPad(hours)}:{zeroPad(minutes)}:{zeroPad(seconds)}
                </span>
            );
        }
    };

    // const sizeHandler = () => {
    //     let windowSize = windowWidth.current;
    //     let size;
    //     if (windowSize > 769 && windowSize < 1024) { // Small screens, laptops
    //         size = '315px';
    //     } else if (windowSize > 481 && windowSize < 768) { // iPads, Tablets
    //         size = '430px';
    //     } else if (windowSize > 320 && windowSize < 480) { // iPads, Tablets
    //         size = '500px';
    //     }else{
    //         size = '315px';
    //     }
    //     return size;
    // }

    const autoCancel = (item) => {
        props.bookingCancellation({
            bookingType: item.BookingType,
            transID: item.TransID,
            reasonForCancel: 'Auto Cancel'
        })
        .then(res => {
            getOverViewList()
        })
    }

    const leavingOfficeHandler = (item) => {
        props.TIME_DETAILS({
            label: 'out',
            date: new Date(),
            location: ''
        })
        const newState = overviewList.map(obj => {
            if (obj.TransID === item.TransID) {
                return { ...obj, leavingState: true };
            }
            return obj;
        });
        setOverviewList(newState);
    }


    const showCancelAlertHandler = () => {
        const newState = overviewList.map(obj => {
            if (obj.TransID === canceltItem.TransID) {
                return { ...obj, cancelState: true };
            }
            return obj;
        });
        setOverviewList(newState);
    }

    const showPresentAlertHandler = () => {
        const newState = overviewList.map(obj => {
            if (obj.TransID === markPresentItem.TransID) {
                return { ...obj, presentState: true };
            }
            return obj;
        });
        setOverviewList(newState);
    }

    const timeDisplayChecker = (item, oras) => {
        // let startTime = moment('2023-08-29 12:00:10').format('YYYY-MM-DD HH:mm:ss')
        let startTime = moment(`${item.Reqdate} ${item.ReqTimeIn}`)
        let end = moment()
        var duration = moment.duration(startTime.diff(end));
        var hours = duration.asHours();
        if (oras === 1){
            return (hours <= 0 && hours > -1) ? true : false;
        } else if (oras === 6){
            return (hours <= 6 && hours > -1) ? true : false;
        }
    }


    const overviewListHandler = () => {
        if (overviewList.length){
            return overviewList.map((item, i) => (
                <div className="row SeatReservation" key={i}>
                    <div className='col-md-8 m-auto'>
                        <div className="box">
                            <div className="boxBorder">
                                <div className='row RowDownload'>
                                    <div className='row m-0 mb-5'>

                                        {
                                            ((timeDisplayChecker(item, 1) && item.isPresent === '0') && !item.ReqCancelDate) ?
                                                <div className="alert alert-danger cancelledBooking" role="alert">
                                                    <FontAwesomeIcon icon='exclamation-triangle' className='fa-lg me-2' />
                                                    <span className='text-dark'>Booking will be automatically cancelled in </span>
                                                    <strong>
                                                        <Countdown date={moment(`${item.Reqdate} ${item.ReqTimeIn}`).add(1, 'hours').format('YYYY-MM-DD HH:mm:ss')} renderer={(props) => rendererProp(props, { item: item })} />
                                                    </strong>
                                                </div>
                                                : null
                                        }

                                        {
                                            (item.cancelState) ?
                                            <div className="alert alert-danger cancelledBooking" role="alert">
                                                <FontAwesomeIcon icon='xmark-circle' className='fa-lg me-2' />
                                                Booking request has been cancelled.
                                            </div>
                                            : null
                                        }

                                        {
                                            (item.presentState) ?
                                            <React.Fragment>
                                                <div className="alert alert-success successBooking" role="alert">
                                                    <FontAwesomeIcon icon='check-circle' className='fa-lg me-2' />
                                                    <span className='text-dark'>Lorem, ipsum dolor sit amet consectetur adipis</span>
                                                </div>
                                                <TimeDetails />
                                            </React.Fragment>
                                            : null
                                        }

                                        {
                                            (item.leavingState) ?
                                            <React.Fragment>
                                                <div className="alert alert-success successBooking" role="alert">
                                                    <FontAwesomeIcon icon='check-circle' className='fa-lg me-2' />
                                                    <span className='text-dark'>
                                                        You have successfully logged out and made the seat available to other users.
                                                    </span>
                                                </div>
                                                <TimeDetails />
                                            </React.Fragment>
                                            : null
                                        }

                                        <div className='col-sm-12 col-md-5'>
                                            <h5>
                                                {bookingTypeHandler(item.BookingType)}
                                                {
                                                    item.ReqCancelDate ?
                                                    <strong className='text-danger ms-2'>(Cancelled)</strong>
                                                    : null
                                                } 
                                            </h5>
                                        </div>
                                        <div className='col-sm-12 col-md-7 text-end DownloadBtnWrapper'>

                                            {
                                                (moment(`${item.Reqdate} ${item.ReqTimeIn}`).add(1, 'hours') < moment()) ?
                                                null
                                                :
                                                <React.Fragment>

                                                    {
                                                        (item.ReqCancelDate || item.isPresent === '1') ?
                                                        null
                                                        :
                                                        <button className='btn me-2' onClick={() => cancelBookingModalHandler(item)}>
                                                            <img src={IconsSolidClose} alt="" />
                                                            <span className='ms-2'>Cancel booking</span>
                                                        </button>
                                                    }

                                                    {
                                                        ((timeDisplayChecker(item, 6) && item.isPresent !== '1') && !item.ReqCancelDate) ?
                                                        <button className='btn markPresent' onClick={() => markPresentModalHandler(item)}>
                                                            <FontAwesomeIcon icon='check' className='' />
                                                            <span className='ms-2'>Mark yourself present</span>
                                                        </button>
                                                        : null
                                                    }

                                                    {
                                                        (item.isPresent === '1' && !item.leavingState) ?
                                                        <button className='btn leavingOffice' onClick={() => leavingOfficeHandler(item)}>
                                                            <FontAwesomeIcon icon='check' className='' />
                                                            <span className='ms-2'>I am leaving the office</span>
                                                        </button>
                                                        : null
                                                    }
                                                    
                                                </React.Fragment>
                                            }
                                            
                                            

                                        </div>
                                    </div>
                                    <div className='row m-0 mb-4'>
                                        <div className='col SeatInfo'>
                                            <div className='BookingIcon'>
                                                <img src={Bldg} alt="" />
                                            </div>
                                            <div className='BookingNumberWrapper'>
                                                <p className='text-secondary'>Reservation booking number</p>
                                                <strong>{item.BookingRefNo}</strong>
                                            </div>
                                        </div>
                                        <div className='col'>
                                            <div>
                                                <span className='me-2 text-secondary'>Office location:</span>
                                                <strong>{item.OfficeName}</strong>
                                            </div>
                                            <div>
                                                <span className='me-2 text-secondary'>Seat location:</span>
                                                <strong>{item.Loc}</strong>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='row m-0 align-items-center'>
                                        <div className='col'>
                                            <div className='CalendarWrapper'>
                                                <div className='DateWrapper  me-4'>
                                                    <span className='month'>
                                                        {moment(item.Reqdate).format('MMM')}
                                                    </span>
                                                    <span className='day'>
                                                        {moment(item.Reqdate).format('DD')}
                                                    </span>
                                                </div>
                                                <div className='TimeWrapper'>
                                                    <div className='StartTime'>
                                                        <small>Start time</small>
                                                        <div className='FullTimeWrapper'>
                                                            <strong className='me-1 TimeText'>
                                                                {moment(`${item.Reqdate} ${item.ReqTimeIn}`).format('hh:mm')}
                                                            </strong>
                                                            <small className='text-uppercase'>
                                                                {moment(`${item.Reqdate} ${item.ReqTimeIn}`).format('a')}
                                                            </small>
                                                        </div>
                                                    </div>
                                                    <div className='DividerLine'>
                                                        <hr />
                                                    </div>
                                                    <div className='EndTime'>
                                                        <small>End time</small>
                                                        <div className='FullTimeWrapper'>
                                                            <strong className='me-1 TimeText'>
                                                                {moment(`${item.Reqdate} ${item.ReqTimeOUt}`).format('hh:mm')}
                                                            </strong>
                                                            <small className='text-uppercase'>
                                                                {moment(`${item.Reqdate} ${item.ReqTimeOUt}`).format('a')}
                                                            </small>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='col'>
                                            <div>
                                                <span className='me-2 text-secondary d-block'>Seat number:</span>
                                                <strong>{item.BookingID}</strong>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                            <div className="scoop scoop1"></div>
                            <div className="scoop scoop2"></div>
                            {
                                (i === (overviewList.length - 1)) ? null :
                                    <React.Fragment>
                                        <div className="scoop scoop3"></div>
                                        <div className="scoop scoop4"></div>
                                    </React.Fragment>
                            }
                        </div>
                    </div>
                </div>
            ));
        }
    }


    const detailsHandler = () => {
        return (
            <div className='detailsMainWrapper mb-4'>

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
                                            <p className='detailValue'>{userInfo.StaffName}</p>

                                            <span className='text-secondary'>Department:</span>
                                            <p className='detailValue'>{userInfo.vcGroupDesc}</p>
                                        </div>
                                        <div className='col'>
                                            <span className='text-secondary'>Position:</span>
                                            <p className='detailValue'>{userInfo.Position}</p>
                                        </div>
                                        <div className='col'>
                                            <span className='text-secondary'>Line of Service:</span>
                                            <p className='detailValue'>{userInfo.LoS}</p>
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

                {overviewListHandler()}

            </div>
        )
    }


    const getOverViewList = () => {
        props.bookingOverviewList({
            reqDate: reqDate
        })
        .then(res => {
            const newArray = res.data.map(object => {
                return { ...object, cancelState: false, presentState: false, leavingState: false };
            });
            setOverviewList(newArray)
        })
    }

    const reloadTimeout = () => {
        setTimeout(() => {
            getOverViewList()
        }, 3000);
    }

    // End Handlers


    // Start useEffect

    useEffect(() => {
        getOverViewList()
    }, [])


    useEffect(() => {
        props.userInformation()
        .then(res => {
            setUserInfo(res.data[0])
        })
    }, [])

    useEffect(() => {
        props.MILESTONE_LIST(mileStone)
    }, [])
    

    // End useEffect
    

    return (
        <MainWrapper className='container-fluid mb-5'>
            <div className='container'>

                <CancelBooking reloadOverview={() => reloadTimeout()} showCancelAlert={() => showCancelAlertHandler()} />
                <MarkPresent reloadOverview={() => reloadTimeout()} showPresentAlert={() => showPresentAlertHandler()}/>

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
        cancelData: state.seats.cancelData,
        seatData: state.seats.seatData,
        markPresentData: state.seats.markPresentData,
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
        bookingOverviewList: (data) => dispatch(
            bookingOverviewList(data)
        ),
        userInformation: (data) => dispatch(
            userInformation(data)
        ),
        CANCEL_DATA: (data) => dispatch({
            type: "CANCEL_DATA",
            payload: data
        }),
        MARK_PRESENT_DATA: (data) => dispatch({
            type: "MARK_PRESENT_DATA",
            payload: data
        }),
        bookingCancellation: (data) => dispatch(
            bookingCancellation(data)
        ),
        TIME_DETAILS: (data) => dispatch({
            type: "TIME_DETAILS",
            payload: data
        }),
        MILESTONE_LIST: (data) => dispatch({
            type: "MILESTONE_LIST",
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
            overflow-y: auto;
            overflow-x: hidden;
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
                    border-top-left-radius: 10px;
                    border-top-right-radius: 10px;
                    font-weight: 600;
                    color: ${Colors.white};
                    width: 75px;
                    height: 40px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
                .day{
                    border: 1px solid ${Colors.gray};;
                    border-bottom-left-radius: 10px;
                    border-bottom-right-radius: 10px;
                    font-weight: 700;
                    font-size: 20px;
                    width: 75px;
                    height: 40px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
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