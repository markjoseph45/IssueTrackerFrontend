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
import { _bookingAutoCancellation, _bookingCancellation, _bookingOverviewList, _leavingOffice, _userInformation } from '../../../../Store/Actions/User/OverviewActions';
import moment from "moment";
import Countdown, { zeroPad } from "react-countdown";
import { useParams } from "react-router-dom";
import LocationTracker from '../../../Elements/LocationTracker';
import DownloadPDF from '../../../Shared/DownloadPDF';
// import auth from "./../../../../Utilities/Shared/Auth";

const mileStone = [
    {
        circle_display: 'check',
        text: 'Request form',
        status: 'active',
    },
    {
        circle_display: 2,
        text: 'Booking confirmed',
        status: 'active',
    },
    // {
    //     circle_display: 3,
    //     text: 'Completed',
    //     status: 'inactive',
    // },
    // {
    //     circle_display: 'xmark',
    //     text: 'Cancelled',
    //     status: 'cancelled',
    // }
];


const Details = (props) => {

    // const windowWidth = useRef(window.innerWidth);
    // const windowHeight = useRef(window.innerHeight);

    // console.log('width: ', windowWidth.current);
    // console.log('height: ', windowHeight.current);

    const { cancelData, markPresentData, timeDetails } = props;

    const { all_bookings_id, bookingType, transID } = useParams()

    const [overviewList, setOverviewList] = useState([])
    const [userInfo, setUserInfo] = useState({})
    const [markPresentStatus, setMarkPresentStatus] = useState(false)
    const [leavingStatus, setLeavingStatus] = useState(false)
    const [showLocationStatus, setShowLocationStatus] = useState(false)
    const [timeLabelType, setTimeLabelType] = useState('')
    const [cancelItem, setCancelItem] = useState({})
    const [leavingItem, setLeavingItem] = useState({})
    

    const completedHandler = () => {
        let newMilestone;
        newMilestone = {
            circle_display: 'check',
            text: 'Completed',
            status: 'active',
        };

        let newMile = [...mileStone];
        newMile.pop()
        return props.MILESTONE_LIST([
            ...newMile,
            {
                circle_display: 'check',
                text: 'Booking confirmed',
                status: 'active',
            },
            newMilestone
        ]);
    }

    const presentHandler = () => {
        let newMile = [...mileStone];
        newMile.pop()
        
        return props.MILESTONE_LIST([
            ...newMile,
            {
                circle_display: 'check',
                text: 'Booking confirmed',
                status: 'active',
            },
            {
                circle_display: 3,
                text: 'Completed',
                status: 'inactive',
            },
        ]);
    }

    const cancelledHandler = () => {
        let newMilestone;
        newMilestone = {
            circle_display: 'xmark',
            text: 'Cancelled',
            status: 'cancelled',
        };

        let newMile = [...mileStone];
        newMile.pop()
        return props.MILESTONE_LIST([
            ...newMile,
            {
                circle_display: 'check',
                text: 'Booking confirmed',
                status: 'active',
            },
            newMilestone
        ]);
    }



    const milestoneHandler = () => {
        console.log('overviewList', overviewList)
        let newMilestone;
        if (overviewList.length === 1){
            switch (overviewList[0].BookingStatus) {
                case 'Completed':
                    return completedHandler();
                case 'Cancelled':
                    return cancelledHandler();
                case 'Present':
                    return presentHandler();
                default:
                    newMilestone = {
                        circle_display: 3,
                        text: 'Completed',
                        status: 'inactive',
                    };
                    break;
            }
        }else{

            let statuArray = [];
            for (const [key, value] of Object.entries(overviewList)) {
                statuArray.push(value.BookingStatus)
            }

            let finalArray =
            statuArray.filter((value, index, array) => {
                return array.indexOf(value) === index;
            })
            
            newMilestone = {
                circle_display: 3,
                text: 'Completed',
                status: 'inactive',
            };
            if(finalArray.length === 1){
                if(finalArray[0] === 'Completed'){
                    return completedHandler();
                } else if (finalArray[0] === 'Cancelled'){
                    return cancelledHandler();
                }
            }
        }

        return props.MILESTONE_LIST([
            ...mileStone,
            newMilestone
        ])
    }

    
    // Start Handlers
    const markPresentModalHandler = (item) => {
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

    const bookingTypeNumber = (BookingType) => {
        switch (BookingType) {
            case 'PRK':
                return 'Parking number'
            case 'MTR':
                return 'Meeting room number'
            default:
                return 'Seat number'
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
        props._bookingAutoCancellation({
            bookingType: item.item.BookingType,
            transID: item.item.TransID,
            reasonForCancel: 'Auto Cancel'
        })
        .then(res => {
            getOverViewList()
        })
    }

    const leavingOfficeHandler = (item) => {
        setLeavingItem(item)

        props.TIME_DETAILS({
            ...timeDetails,
            label: 'out',
            date: new Date(),
            location: ''
        })

        props._leavingOffice({
            bookingType: item.BookingType,
            transID: item.TransID
        })
        .then(res => {
            setLeavingStatus(true);
            setTimeLabelType('out');
            // setShowLocationStatus(true);
            reloadTimeout();
        })
    }

    const showLocationHandler = () => {
        setTimeLabelType('in');
        // setShowLocationStatus(true);
    }

    const showCancelAlertHandler = () => {
        const newState = overviewList.map(obj => {
            if (obj.TransID === cancelItem.TransID) {
                return { ...obj, cancelState: true };
            }
            return obj;
        });
        setOverviewList(newState);
    }

    const showPresentAlertHandler = () => {
        setMarkPresentStatus(true)
    }

    const timeDisplayChecker = (item, type, hr) => {
        // let startTime = moment('2023-08-29 12:00:10').format('YYYY-MM-DD HH:mm:ss')
        let startTime = moment(`${item.Reqdate} ${item.ReqTimeIn}`)
        let end = moment()
        var duration = moment.duration(startTime.diff(end));
        var hours = duration.asHours();

        // show mark present button 5 hrs before start time
        if (type === 'markPresent') // Seats and SeatBooking
        {
            return (hours <= hr && hours > -2) ? true : false;
        }
        if (type === 'cancel') // Seats and SeatBooking
        {
            if(item.BookingType === 'PRK'){
                return (hours <= 0 && hours > -0.5) ? true : false;
            }else{
                return (hours <= 0 && hours > -1) ? true : false;
            }
        }
    }


    const LocationLabelHandler = (item) => {
        if(item.BookingType === 'PRK'){
            return 'Parking';
        } else if (item.BookingType === 'MTR'){
            return 'Meeting';
        }else{
            return 'Seat';
        }
    }



    const boxClass = (i) => {
        if (overviewList.length){
            if (i === (overviewList.length - 1)){
                return 'dualBox';
            }
        }
        return '';
    }



    const overviewListHandler = () => {
        if (overviewList.length){
            return overviewList.map((item, i) => (
                <div 
                className="row SeatReservation" 
                // className="SeatReservation" 
                key={i}>
                    <div 
                    className='col-md-8 m-auto'
                    // className='SeatReservation__col'
                    >
                        {/* (i === (overviewList.length - 1)) ? 'dualBox' : null  */}
                        <div className="box">
                            <div className={`boxBorder ${boxClass(i)}`}>
                            <div className='row RowDownload RowDownload--p0'>
                                    {
                                        (item.cancelState) ?
                                        <div className="alert alert-danger cancelledBooking" role="alert">
                                            <FontAwesomeIcon icon='xmark-circle' className='fa-lg me-2' />
                                            Booking request has been cancelled.
                                        </div>
                                        : null
                                    }
                                    {
                                        ((timeDisplayChecker(item, 'cancel', 1) && item.isPresent === '0') && !item.ReqCancelDate) ?
                                            <div className="alert alert-danger cancelledBooking" role="alert">
                                                <FontAwesomeIcon icon='exclamation-triangle' className='fa-lg me-2' />
                                                <span className='text-dark'>Booking will be automatically cancelled in </span>
                                                <strong>
                                                    <Countdown date={moment(`${item.Reqdate} ${item.ReqTimeIn}`).add(item.BookingType === 'PRK' ? 0.5 : 1, 'hours').format('YYYY-MM-DD HH:mm:ss')} renderer={(props) => rendererProp(props, { item: item })} />
                                                </strong>
                                            </div>
                                            : null
                                    }
                                    <div className='row m-0 mb-3 p-0'>

                                        <div 
                                        className='col-sm-12 col-md'
                                        // className=''
                                        >
                                            <h5 className='seatReservation__header'>
                                                {bookingTypeHandler(item.BookingType)}
                                                {
                                                    item.ReqCancelDate ?
                                                    <span className='text-danger ms-2'>(Cancelled)</span>
                                                    : null
                                                } 
                                            </h5>
                                        </div>
                                        <div 
                                        className='col-sm-12 col-md text-md-end DownloadBtnWrapper'
                                        // className='text-end DownloadBtnWrapper'
                                        >

                                            {
                                                (moment(`${item.Reqdate} ${item.ReqTimeIn}`).add(1, 'hours') < moment()) ?
                                                null
                                                :

                                                (item.cancelState) ? (null) : (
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
                                                        ((timeDisplayChecker(item, 'markPresent', 5) && item.isPresent !== '1') && !item.ReqCancelDate) ?
                                                        <button className='btn markPresent' onClick={() => markPresentModalHandler(item)}>
                                                            <FontAwesomeIcon icon='check' className='' />
                                                            <span className='ms-2'>Mark yourself present</span>
                                                        </button>
                                                        : null
                                                    }

                                                    

                                                </React.Fragment>
                                                )

                                            }

                                            {
                                                (item.isPresent === '1' && !item.isEarlyOutDate && item.BookingStatus !== 'Completed') ?
                                                    <button className='btn leavingOffice' onClick={() => leavingOfficeHandler(item)}>
                                                        <FontAwesomeIcon icon='check' className='' />
                                                        <span className='ms-2'>I am leaving the {
                                                            (item.BookingType === "MTR") ?
                                                                ('meeting room')
                                                                :
                                                                ('office')
                                                        }</span>
                                                    </button>
                                                    : null
                                            }

                                        </div>
                                    </div>
                                    <div className='row m-auto mb-3 p-0'>
                                        <div className='col-xs-12 col-md SeatInfo'>
                                            <div className='BookingIcon'>
                                                <img src={Bldg} alt="" />
                                            </div>
                                            <div className='BookingNumberWrapper'>
                                                <p className='text-secondary'>Reservation booking number</p>
                                                <strong className='detailValue'>{item.BookingRefNo}</strong>
                                            </div>
                                        </div>
                                        <div className='col-xs-12 col-md'>
                                            <div>
                                                <span className='me-2 text-secondary'>Office location:</span>
                                                <strong className='detailValue'>{item.OfficeName}</strong>
                                            </div>
                                            <div>
                                                <span className='me-2 text-secondary'>{LocationLabelHandler(item)} location:</span>
                                                <strong className='detailValue'>{item.Loc}</strong>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='row p-0 m-0 align-items-center'>
                                        <div className='col-xs-12 col-md-7'>
                                            <div className='CalendarWrapper'>
                                                <div className='DateWrapper  me-4'>
                                                    <span className='month'>
                                                        {/* {moment(item.Reqdate).format('MMM')} */}
                                                        {moment(item.Reqdate).format('YYYY')}
                                                    </span>
                                                    <span className='day'>
                                                        {moment(item.Reqdate).format('MMM').toUpperCase()} 
                                                        &nbsp;
                                                        {moment(item.Reqdate).format('DD')}
                                                    </span>
                                                </div>
                                                <div className='TimeWrapper'>
                                                    <div className='StartTime'>
                                                        <div>Start time</div>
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
                                                        <div>End time</div>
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
                                        <div className='col-xs-12 col-md-5'>
                                            <div className='seatNumberWrapper'>
                                                <span className='me-2 text-secondary d-block'>{bookingTypeNumber(item.BookingType)}:</span>
                                                <strong className='detailValue'>{item.BookingID}</strong>
                                            </div>
                                        </div>
                                    </div>

                                    {/* for meeting room */}
                                    {
                                        (item.BookingType === 'MTR') ?
                                            <div className='row m-0 mt-4'>
                                                <div className='col'>
                                                    <span className='me-2 text-secondary d-block'>Participants</span>
                                                    <strong className='detailValue'>{item.participants}</strong>
                                                </div>
                                            </div>
                                        : null
                                    }
                                    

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

    const leavingItemHandler = () => {
        if (leavingItem.BookingType === 'STS' || leavingItem.BookingType === 'STB'){
            return ' seat ';
        } else if (leavingItem.BookingType === 'MTR'){
            return ' meeting room ';
        }else{
            return ' parking slot ';
        }
    }

    const detailsHandler = () => {
        return (
            <div className='detailsMainWrapper mb-4' id='detailsMainWrapper'>
                {   (leavingStatus) ? (
                        null
                ) : ((markPresentStatus) ?
                <div className='row'>
                    <div className='col-md-8 m-auto'>
                        <div className="alert alert-success successBooking" role="alert">
                            <FontAwesomeIcon icon='check-circle' className='fa-lg me-2' />
                            <span className='text-dark'>You have successfully marked yourself present, below are the gathered details for this action.</span>
                        </div>
                        <TimeDetails timeConfirmation={"Time in"}/>
                    </div>
                </div>
                : null)
 
                }

                {
                    (leavingStatus) ?
                        <div className='row'>
                            <div className='col-md-8 m-auto'>
                                <div className="alert alert-success successBooking" role="alert">
                                    <FontAwesomeIcon icon='check-circle' className='fa-lg me-2' />
                                    <span className='text-dark'>
                                        You have successfully logged out and made the 
                                        { leavingItemHandler() }
                                        available to other users.
                                    </span>
                                </div>
                                <TimeDetails timeConfirmation={"Time out"}/>
                            </div>
                        </div>
                    : null
                }
                

                <div className="row ReservationDetails">
                    <div className='col-md-8 m-auto'>

                        <div className="box">
                            <div className="boxBorder">
                                <div className='row RowDownload'>
                                    <div className='col-sm-12 col-md-4' id='block1'>
                                        <h5 className='reservationDetails__header '>Reservation details</h5>
                                    </div>
                                    <div className='col-sm-12 col-md text-end DownloadBtnWrapper'>
                                        <DownloadPDF targetElementId={'detailsMainWrapper'}/>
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
                                        <div className='col-12' >
                                            <h5 className='employeeDetails__header'>Employee details</h5>
                                        </div>
                                    </div>
                                    <div className='row'>
                                        <div className='col'>
                                            <span className='text-secondary'>Employee name:</span>
                                            <p className='detailValue'>{userInfo.StaffName}</p>
                                        </div>
                                        <div className='col'>
                                            <span className='text-secondary'>Position:</span>
                                            <p className='detailValue'>{userInfo.Position}</p>
                                        </div>
                                        <div className='col'>
                                            <span className='text-secondary'>Line of Service:</span>
                                            <p className='detailValue'>{userInfo.LoS}</p>
                                        </div>
                                        <div className='col-12'>
                                            <span className='text-secondary'>Department:</span>
                                            <p className='detailValue'>{userInfo.vcGroupDesc}</p>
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
        let params;
        if (all_bookings_id){ // all overview
            // url = `Booking/Overview/NewBook?reqGUID=${auth.GUID}&reqDate=${reqDate}`;
            params = {
                url: `/user/bookingOverview`,
                data: { all_bookings_id }
            }
        }else{ // individual overview
            // url = `Booking/History/Overview?reqGUID=${auth.GUID}&bookingType=${bookingType}&transID=${transID}`;
            params = {
                url: `/user/historyOverview`,
                data: { bookingType, transID }
            }
        }
        props._bookingOverviewList(params)
        .then(res => {
            const newArray = res.data.map(object => {
                return { ...object, cancelState: false };
            });
            setOverviewList(newArray)
        })
    }




    const reloadTimeout = () => {
        setTimeout(() => {
            getOverViewList()
        }, 2000);
    }

    // End Handlers


    // Start useEffect

    useEffect(() => {
        props.HISTORY_MODAL(false);
        getOverViewList()
    }, [transID])


    useEffect(() => {
        props._userInformation()
        .then(res => {
            setUserInfo(res.data)
            
        })
    }, [])

    useEffect(() => {
        milestoneHandler()
    }, [overviewList])
    


    return (
        <MainWrapper className='container-fluid mb-5'>
            {/* <button className='btn' onClick={printDetails}>Print details</button> */}
            <div className='container'>

                <CancelBooking showCancelAlert={() => showCancelAlertHandler()} reloadOverview={() => reloadTimeout()} />
                <MarkPresent reloadOverview={() => reloadTimeout()} showPresentAlert={() => showPresentAlertHandler()}
                    showLocation={() => showLocationHandler()}/>

                <div className='row titleMarker'>
                    <h3 className='bookingDetails'>Booking details</h3>
                    <p>
                        Below are the details of your reservation, note that during the reserved date you are required to mark yourself present up until an allowable period of time after your reserved start time, <br /> 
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
        markPresent: state.shared.markPresent,
        cancelData: state.seats.cancelData,
        seatData: state.seats.seatData,
        markPresentData: state.seats.markPresentData,
        timeDetails: state.seats.timeDetails,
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
        _bookingOverviewList: (data) => dispatch(
            _bookingOverviewList(data)
        ),
        _userInformation: (data) => dispatch(
            _userInformation(data)
        ),
        CANCEL_DATA: (data) => dispatch({
            type: "CANCEL_DATA",
            payload: data
        }),
        MARK_PRESENT_DATA: (data) => dispatch({
            type: "MARK_PRESENT_DATA",
            payload: data
        }),
        _bookingCancellation: (data) => dispatch(
            _bookingCancellation(data)
        ),
        _bookingAutoCancellation: (data) => dispatch(
            _bookingAutoCancellation(data)
        ),
        TIME_DETAILS: (data) => dispatch({
            type: "TIME_DETAILS",
            payload: data
        }),
        MILESTONE_LIST: (data) => dispatch({
            type: "MILESTONE_LIST",
            payload: data
        }),
        _leavingOffice: (data) => dispatch(
            _leavingOffice(data)
        ),
        HISTORY_MODAL: (data) => dispatch({
            type: "HISTORY_MODAL",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Details)

const MainWrapper = Styled.div`
    .bookingDetails {
        font-family: Arial, Regular;
        font-size: 26px;
        font-weight: 700;
    }
    .titleMarker{
        margin-top: 3rem;
        margin-bottom: 3rem;
    }
    .box {
        position: relative;
        overflow: hidden;
        /* min-height: 315px; */
        height: auto;
    }
    .boxBorder {
        height: 100%;
        width: 100%;
        border: 1px solid ${Colors.gray};
        transition: border 300ms ease;
    }
    .RowDownload{
        padding: 1rem;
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

        // &--p0 {
        //     padding: 0;
        // }
    }
    .downloadIcon {
        padding-bottom: 4px;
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
    .p-0 {
        padding: 0;
    }
    .seatReservation__header,
    .reservationDetails__header,
    .employeeDetails__header {
        font-size: 24px;
        font-family: Arial, Regular;
        font-weight: 700;

    }

    .seatReservation__header-wrap {
        display: flex;
        justify-content: space-between;
        padding-bottom: 24px;
    }

    .ReservationDetails{
        .box {
            height: 105px;
            min-height: unset;
        }
        @media only screen and (min-width: 600px) {
            .box {
                height: 105px;
            }
        }
        /* @media only screen and (max-width: 600px) {
            .box {
                height: 150px;
            }
        } */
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
        /* @media only screen and (min-width: 600px) {
            .box {
                height: 250px;
            }
        }
        @media only screen and (max-width: 600px) {
            .box {
                height: 350px;
            }
        } */
        .boxBorder{
            border-top: none;
            border-bottom: none;
            background-image: linear-gradient(to right, #ccc 50%, rgba(255, 255, 255, 0) 0%);
            background-position: bottom;
            background-size: 7px 2px;
            background-repeat: repeat-x;
        }
    }

    .detailValue{
        font-size: 18px;
        font-weight: 700;
        color: ${Colors.dune};
    }
    .SeatReservation{

        .box {
            min-height: auto;
            height: auto;
        }
        
        .boxBorder{
            border-top: none;
            overflow-y: auto;
            overflow-x: hidden;
            position: relative;
            &.dualBox{
                border-bottom-left-radius: 15px;
                border-bottom-right-radius: 15px;
            }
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
            .DateWrapper{
                display: flex;
                flex-direction: column;
                align-items: center;
                .month{
                    font-size: 18px;
                    background: ${Colors.grenadier};
                    border-top-left-radius: 10px;
                    border-top-right-radius: 10px;
                    font-weight: 600;
                    color: ${Colors.white};
                    width: 77px;
                    height: 37px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
                .day{
                    font-size: 18px;
                    border: 1px solid ${Colors.gray};;
                    border-bottom-left-radius: 10px;
                    border-bottom-right-radius: 10px;
                    font-weight: 700;
                    width: 77px;
                    height: 50px;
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
            }
        }
    }

    


    @media only screen and (min-width: 992px) {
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
        .boxBorder {
            position: absolute;
        }
        .RowDownload{
            padding: 2rem;
        }

        .SeatReservation__col {
            padding: 0 5px;
            width: 66.66666667%;
            margin: 0 auto !important;
        }
        .CalendarWrapper{
            border-right: 1px solid ${Colors.gray};
        }
        .DividerLine{
            margin-left: 10px;
            margin-right: 10px;
            hr{
                width: 50px;
            }
        }
        .EmployeeDetails{
            .box{
                min-height: 250px;
            }
        }
    }


    @media only screen and (max-width: 600px) {
        .markPresent, .leavingOffice{
            margin-top: 5px;
        }
        .SeatInfo{
            margin-top: 10px;
            margin-bottom: 10px;
        }
        .DividerLine{
            margin-left: 10px;
            margin-right: 10px;
            hr{
                width: 20px;
            }
        }
        .seatNumberWrapper{
            margin-top: 15px;
        }
        .titleMarker{
            margin-top: 1rem;
            margin-bottom: 1rem;
        }
    }
`