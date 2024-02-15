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
// import auth from "./../../../../Utilities/Shared/Auth";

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

    const { cancelData, markPresentData } = props;

    const { reqDate, bookingType, transID } = useParams()

    const [overviewList, setOverviewList] = useState([])
    const [userInfo, setUserInfo] = useState({})
    const [markPresentStatus, setMarkPresentStatus] = useState(false)
    const [leavingStatus, setLeavingStatus] = useState(false)
    const [showLocationStatus, setShowLocationStatus] = useState(true)
    const [timeLabelType, setTimeLabelType] = useState('')
    const [cancelItem, setCancelItem] = useState({})
    // console.log(userInfo)
    const milestoneHandler = () => {
        let newMilestone;
        if (overviewList.length === 1){
            switch (overviewList[0].BookingStatus) {
                case 'Completed':
                    newMilestone = {
                        circle_display: 3,
                        text: 'Completed',
                        status: 'active',
                    };
                    break;
                case 'Cancelled':
                    newMilestone = {
                        circle_display: 'xmark',
                        text: 'Cancelled',
                        status: 'cancelled',
                    };
                    break;
                default:
                    newMilestone = {
                        circle_display: 3,
                        text: 'Completed',
                        status: 'inactive',
                    };
                    break;
            }
        }else{
            newMilestone = {
                circle_display: 3,
                text: 'Completed',
                status: 'inactive',
            };
        }
        props.MILESTONE_LIST([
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
            bookingType: item.BookingType,
            transID: item.TransID,
            reasonForCancel: 'Auto Cancel'
        })
        .then(res => {
            getOverViewList()
        })
    }

    const leavingOfficeHandler = (item) => {
        props._leavingOffice({
            bookingType: item.BookingType,
            transID: item.TransID
        })
        .then(res => {
            setLeavingStatus(true);
            setTimeLabelType('out');
            setShowLocationStatus(true);
            reloadTimeout();
        })
    }

    const showLocationHandler = () => {
        setTimeLabelType('in');
        setShowLocationStatus(true);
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
    // function print() {
    //     let sectionPrint = document.querySelector('.thisDivPrint').innerHTML;
    //     let printWindow = window.open('', '_blank')
    //     printWindow.document.open()
    //     printWindow.document.write('<html><head><title>Print</title></head><body>' +sectionPrint+'</body></html>')
    //     printWindow.document.open()

    //     printWindow.print()
    // }






    const overviewListHandler = () => {
        if (overviewList.length){
            return overviewList.map((item, i) => (
                <div className="row SeatReservation " key={i}>
                    <div className='col-md-8 m-auto'>
                        <div className="box">
                            <div className="boxBorder">
                                <div className='row RowDownload RowDownload--p0'>
                                    <div className='row m-0 mb-5 p-0'>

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

                                        <div className='col-sm-12 col-md-5'>
                                            <h5 className='seatReservation__header'>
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
                                                        (item.isPresent === '1' && !item.isEarlyOutDate) ?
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
                                                <strong className='detailValue'>{item.BookingRefNo}</strong>
                                            </div>
                                        </div>
                                        <div className='col'>
                                            <div>
                                                <span className='me-2 text-secondary'>Office location:</span>
                                                <strong className='detailValue'>{item.OfficeName}</strong>
                                            </div>
                                            <div>
                                                <span className='me-2 text-secondary'>Seat location:</span>
                                                <strong className='detailValue'>{item.Loc}</strong>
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
                                        <div className='col'>
                                            <div>
                                                <span className='me-2 text-secondary d-block'>Seat number:</span>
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


    const detailsHandler = () => {
        return (
            <div className='detailsMainWrapper mb-4'>


                {
                    (markPresentStatus) ?
                    <div className='row'>
                        <div className='col-md-8 m-auto'>
                            <div className="alert alert-success successBooking" role="alert">
                                <FontAwesomeIcon icon='check-circle' className='fa-lg me-2' />
                                <span className='text-dark'>You have successfully marked yourself as present, below are the gathered details for this action.</span>
                            </div>
                            <TimeDetails />
                        </div>
                    </div>
                    : null
                }

                {
                    (leavingStatus) ?
                        <div className='row'>
                            <div className='col-md-8 m-auto'>
                                <div className="alert alert-success successBooking" role="alert">
                                    <FontAwesomeIcon icon='check-circle' className='fa-lg me-2' />
                                    <span className='text-dark'>
                                        You have successfully logged out and made the seat available to other users.
                                    </span>
                                </div>
                                <TimeDetails />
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

                                        <button className='btn me-2' 
                                       >
                                            
                                            <img src={Download} alt="" className='downloadIcon'/>
                                            <span className='ms-2'>Download</span> 
                                       
                                           
                                        </button>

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
        let params;
        if (reqDate){ // all overview
            // url = `Booking/Overview/NewBook?reqGUID=${auth.GUID}&reqDate=${reqDate}`;
            params = {
                url: `/user/bookingOverview`,
                data: { reqDate }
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
        }, 3000);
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
    

    // End useEffect
    // let styles = `
    // <style>
    // .bookingDetails {
    //     font-family: Arial, Regular;
    //     font-size: 26px;
    //     font-weight: 700;
    // }
    // .box {
    //     position: relative;
    //     overflow: hidden;
    // }
    // .boxBorder {
    //     height: 100%;
    //     width: 100%;
    //     position: absolute;
    //     border: 1px solid ${Colors.gray};
    //     transition: border 300ms ease;
    // }
    // .scoop {
    //     background: ${Colors.white};
    //     border: 1px solid ${Colors.gray};
    //     position: absolute;
    //     border-radius: 50%;
    //     height: 40px;
    //     width: 40px;
    //     transition: border 300ms ease;
    // }
    // .scoop1 {
    //     left: -20px;
    //     top: -20px;
    // }
    // .scoop2 {
    //     right: -20px;
    //     top: -20px;
    // }
    // .scoop3 {
    //     left: -20px;
    //     bottom: -20px;
    // }
    // .scoop4 {
    //     right: -20px;
    //     bottom: -20px;
    // }
    // .RowDownload{
    //     padding: 2rem;
    //     .DownloadBtnWrapper{
    //         button{
    //             background: ${Colors.porcelain};
    //             border-radius: 4px;
    //         }
    //         .markPresent, .leavingOffice{
    //             background: ${Colors.grenadier};
    //             color: ${Colors.white};
    //         }
    //     }

    //     // &--p0 {
    //     //     padding: 0;
    //     // }
    // }
    // .downloadIcon {
    //     padding-bottom: 4px;
    // }
    // .detailsMainWrapper{
    //     .cancelledBooking{
    //         background-color: ${Colors.vistaWhite};
    //         border: 1px solid ${Colors.redSolid};
    //         color: ${Colors.redSolid};
    //     }
    //     .successBooking{
    //         border: 1px solid ${Colors.irishGreen};
    //         background: ${Colors.honeyDew};
    //         .fa-circle-check{
    //             color: ${Colors.irishGreen};
    //         }
    //     }
    // }
    // .accordionContainer{
    //     .accordionWrapper{
    //         display: flex;
    //         justify-content: space-between;
    //         align-items: center;
    //         strong{
    //             font-size: 20px;
    //         }
    //         div{
    //             width: 100%;
    //             hr{
    //                 border-top: 2px solid ${Colors.muted};
    //             }
    //         }
    //         button{
    //             background: ${Colors.charlestonGreen};
    //             color: ${Colors.white};
    //             border-radius: 50%;
    //             height: 27px;
    //             width: 27px;
    //             display: flex;
    //             align-items: center;
    //             justify-content: center;
    //         }
    //     }
    // }
    // .p-0 {
    //     padding: 0;
    // }
    // .seatReservation__header,
    // .reservationDetails__header,
    // .employeeDetails__header {
    //     font-size: 24px;
    //     font-family: Arial, Regular;
    //     font-weight: 700;
    // }
    // .ReservationDetails{
    //     @media only screen and (min-width: 600px) {
    //         .box {
    //             height: 105px;
    //         }
    //     }
    //     @media only screen and (max-width: 600px) {
    //         .box {
    //             height: 150px;
    //         }
    //     }
    //     .RowDownload{
    //         display: flex;
    //         align-items: center;
    //     }
    //     .boxBorder{
    //         border-bottom: none;
    //         border-top-left-radius: 15px;
    //         border-top-right-radius: 15px;
    //         background-image: linear-gradient(to right, #ccc 50%, rgba(255, 255, 255, 0) 0%);
    //         background-position: bottom;
    //         background-size: 7px 2px;
    //         background-repeat: repeat-x;
    //     }
    // }
    // .EmployeeDetails{
    //     @media only screen and (min-width: 600px) {
    //         .box {
    //             height: 250px;
    //         }
    //     }
    //     @media only screen and (max-width: 600px) {
    //         .box {
    //             height: 350px;
    //         }
    //     }
    //     .boxBorder{
    //         border-top: none;
    //         border-bottom: none;
    //         background-image: linear-gradient(to right, #ccc 50%, rgba(255, 255, 255, 0) 0%);
    //         background-position: bottom;
    //         background-size: 7px 2px;
    //         background-repeat: repeat-x;
    //     }
    // }
    // .detailValue{
    //     font-weight: 700;
    //     color: ${Colors.dune};
    // }
    // .SeatReservation{
    //     @media only screen and (min-width: 600px) {
    //         .box {
    //             height: 315px;
    //         }
    //     }
    //     @media only screen and (max-width: 600px) {
    //         .box {
    //             height: 430px;
    //         }
    //     }
        
    //     .boxBorder{
    //         border-top: none;
    //         border-bottom-left-radius: 15px;
    //         border-bottom-right-radius: 15px;
    //         overflow-y: auto;
    //         overflow-x: hidden;
    //     }
    //     .SeatInfo{
    //         display: flex;
    //         align-items: center;
    //         .BookingIcon{
    //             margin-right: 20px;
    //         }
    //         .BookingNumberWrapper{
    //             p{
    //                 margin: 0;
    //             }
    //             strong{
    //                 font-size: 20px;
    //             }
    //         }
    //     }
    //     .CalendarWrapper{
    //         display: flex;
    //         border-right: 1px solid ${Colors.gray};
    //         .DateWrapper{
    //             display: flex;
    //             flex-direction: column;
    //             align-items: center;
    //             .month{
    //                 background: ${Colors.grenadier};
    //                 border-top-left-radius: 10px;
    //                 border-top-right-radius: 10px;
    //                 font-weight: 600;
    //                 color: ${Colors.white};
    //                 width: 75px;
    //                 height: 40px;
    //                 display: flex;
    //                 justify-content: center;
    //                 align-items: center;
    //             }
    //             .day{
    //                 border: 1px solid ${Colors.gray};;
    //                 border-bottom-left-radius: 10px;
    //                 border-bottom-right-radius: 10px;
    //                 font-weight: 700;
    //                 font-size: 20px;
    //                 width: 75px;
    //                 height: 40px;
    //                 display: flex;
    //                 justify-content: center;
    //                 align-items: center;
    //             }
    //         }
    //         .TimeWrapper{
    //             display: flex;
    //             align-items: center;
    //             .FullTimeWrapper{
    //                 display: flex;
    //                 align-items: center;
    //                 .TimeText{
    //                     font-size: 18px;
    //                 }
    //             }
    //             .DividerLine{
    //                 margin-left: 10px;
    //                 margin-right: 10px;
    //                 hr{
    //                     width: 50px;
    //                 }
    //             }
    //         }
    //     }
    // }
    // </style>
    // `

    // const printDetails = () => {
    //     let sectionPrint = document.querySelector(".detailsMainWrapper").innerHTML
    //     let printWindow = window.open('', '_blank')
    //     printWindow.document.open()
    //     printWindow.document.write(
    //         '<html><head><title>Print</title>'+ styles +'</head><body>' + sectionPrint +'</body></html>'
    //         )
    //     // "../../../../../node_modules/bootstrap/dist/css/bootstrap.min.css"
    
    //     printWindow.document.close()
    //     printWindow.print()
    // }

    return (
        <MainWrapper className='container-fluid mb-5'>
            {/* <button className='btn' onClick={printDetails}>Print details</button> */}
            <div className='container'>

                {
                    (showLocationStatus) ?
                    <LocationTracker timeLabel={timeLabelType} />
                    : null
                }

                <CancelBooking reloadOverview={() => reloadTimeout()} showCancelAlert={() => showCancelAlertHandler()} />
                <MarkPresent reloadOverview={() => reloadTimeout()} showPresentAlert={() => showPresentAlertHandler()}
                    showLocation={() => showLocationHandler()}/>

                <div className='row mb-5 mt-5'>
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
        font-weight: 700;
        color: ${Colors.dune};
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