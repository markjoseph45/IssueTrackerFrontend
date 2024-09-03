import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Styled from 'styled-components';
import Seat from "./../../Utilities/Images/Homepage/SeatBlk.png";
import Car from "./../../Utilities/Images/Homepage/CarBlk.png";
import Meeting from "./../../Utilities/Images/Homepage/MeetRoomBlk.png";
import Colors from "./../../Utilities/Styles/Colors";
import { connect } from 'react-redux';
import { _getFloatingNotif } from '../../Store/Actions/User/SeatActions';
import moment from "moment";
import Countdown, { zeroPad } from "react-countdown";
import { _bookingCancellation } from '../../Store/Actions/User/OverviewActions';
import { useNavigate } from "react-router-dom";




const FloatingNotification = (props) => {

    const navigate = useNavigate();

    const [seatNotif, setSeatNotif] = useState(false);
    const [parkingNotif, setParkingNotif] = useState(false);
    const [meetingNotif, setMeetingNotif] = useState(false);
    const [seatsList, setSeatsList] = useState([])
    const [parkingList, setParkingList] = useState([])
    const [meetingList, setMeetingList] = useState([])

    // Start Handler

    // Get today to set mindate as today //
    const currentDate = moment().format('YYYY-MM-DD');

    const getFloatingNotifHandler = () => {
        props._getFloatingNotif({reqDate: currentDate})
        .then(res => {
            const seatsArray = res.data.filter(obj => {
                if (obj.BookingType === 'STS' || obj.BookingType === 'STB') {
                    return obj;
                }
            });
            setSeatsList(seatsArray);

            const parkingArray = res.data.filter(obj => {
                if (obj.BookingType === 'PRK') {
                    return obj;
                }
            });
            setParkingList(parkingArray);

            const meetingArray = res.data.filter(obj => {
                if (obj.BookingType === 'MTR') {
                    return obj;
                }
            });
            setMeetingList(meetingArray);
        })
    }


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


    const autoCancel = (item) => {
        props._bookingCancellation({
            bookingType: item.BookingType,
            transID: item.TransID,
            reasonForCancel: 'Auto Cancel'
        })
            .then(res => {
                getFloatingNotifHandler()
            })
    }

    const timeDisplayChecker = (item) => {
        // let startTime = moment('2023-08-29 12:00:10').format('YYYY-MM-DD HH:mm:ss')
        let startTime = moment(`${item.Reqdate} ${item.ReqTimeIn}`)
        let end = moment()
        var duration = moment.duration(startTime.diff(end));
        var hours = duration.asHours();
        return (hours <= 0 && hours > -1) ? true : false;
    }


    const noDisplayChecker = () => {
        return ((seatsList.length + parkingList.length + meetingList.length) >= 1) ? true : false;
    }

    const clickHandler = (item) => {
        return navigate(`/user/seat_booking/overview/${item.TransID}`)
    }

    const listHandler = (data) => {
        return data.map((item, i) => (
            <div className='seatContainer' key={i}>

                {
                    ((timeDisplayChecker(item) && item.isPresent === '0') && !item.ReqCancelDate) ?
                        <div className='row m-0 ps-4 pe-4 pb-2'>
                            <div className='row m-0 p-3 detailsWrapper alertWarning'>
                                <div className='col-1 p-0'>
                                    <FontAwesomeIcon icon='triangle-exclamation' className='exclamationIcon' />
                                </div>
                                <div className='col'>
                                    <span className='text-dark'>Booking will be automatically cancelled in </span>
                                    <strong>
                                        <Countdown date={moment(`${item.Reqdate} ${item.ReqTimeIn}`).add(1, 'hours').format('YYYY-MM-DD HH:mm:ss')} renderer={(props) => rendererProp(props, { item: item })} />
                                    </strong>
                                </div>
                            </div>
                        </div>
                    : null
                }
                

                <div className='row m-0 p-4 pt-0'>
                    <div className='col p-3 detailsWrapper' onClick={() => clickHandler(item)}>
                        <div className='mb-2'>
                            <span className='d-block'>Date</span>
                            <strong>
                                {moment(item.Reqdate).format('DD MMM YYYY')}
                            </strong>
                        </div>
                        <div className='mb-2'>
                            <span className='d-block'>Reservation booking number</span>
                            <strong>{item.BookingRefNo}</strong>
                        </div>
                        <div className='row'>
                            <div className='col'>
                                <span className='d-block'>Start time</span>
                                <strong>
                                    {moment(`${item.Reqdate} ${item.ReqTimeIn}`).format('hh:mm A')}
                                </strong>
                            </div>
                            <div className='col'>
                                <span className='d-block'>End time</span>
                                <strong>
                                    {moment(`${item.Reqdate} ${item.ReqTimeOUt}`).format('hh:mm A')}
                                </strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        ));

    }


    const listContent = () => {
        return (
                <React.Fragment>

                {
                (seatsList.length) ?
                    <div className='row m-0 ps-4 pe-4'>
                        <div className='row m-0 p-0'>
                            <div className='accordionWrapper mb-3'>
                                <div className=''>
                                    <img src={Seat} alt='' />
                                    <span className='ms-2 fw-bold'>Seat</span>
                                </div>
                                <div className='hrWrapper' style={{ width: '60%' }}>
                                    <hr />
                                </div>
                                <div className='arrowWrapper'>
                                    <FontAwesomeIcon className={`arrowIcon ${seatNotif ? 'fa-rotate-180' : ''}`} icon='chevron-up' onClick={() => setSeatNotif(!seatNotif)} />
                                </div>
                            </div>
                        </div>
                    </div>
                    : null
                }

                {(seatNotif) ? listHandler(seatsList) : null}


                {
                (parkingList.length) ?
                    <div className='row m-0 ps-4 pe-4'>
                        <div className='row m-0 p-0'>
                            <div className='accordionWrapper mb-3'>
                                <div className=''>
                                    <img src={Car} alt='' />
                                    <span className='ms-2 fw-bold'>Parking</span>
                                </div>
                                <div className='hrWrapper' style={{ width: '40%' }}>
                                    <hr />
                                </div>
                                <div className='arrowWrapper'>
                                        <FontAwesomeIcon className={`arrowIcon ${parkingNotif ? 'fa-rotate-180' : ''}`} onClick={() => setParkingNotif(!parkingNotif)} />
                                </div>
                            </div>
                        </div>
                    </div>
                    : null
                }

                {(parkingNotif) ? listHandler(parkingList) : null}

                {
                    (meetingList.length) ?
                        <div className='row m-0 ps-4 pe-4'>
                            <div className='row m-0 p-0'>
                                <div className='accordionWrapper mb-3'>
                                    <div className=''>
                                        <img src={Meeting} alt='' />
                                        <span className='ms-2 fw-bold'>Meeting</span>
                                    </div>
                                    <div className='hrWrapper' style={{ width: '40%' }}>
                                        <hr />
                                    </div>
                                    <div className='arrowWrapper'>
                                        <FontAwesomeIcon className={`arrowIcon ${meetingNotif ? 'fa-rotate-180' : ''}`} icon='chevron-up' onClick={() => setMeetingNotif(!meetingNotif)} />
                                    </div>
                                </div>
                            </div>
                        </div>
                        : null
                }

                {(meetingNotif) ? listHandler(meetingList) : null}

            </React.Fragment>


                


        )
    }
    // End Handler


    // Start useEffect

    useEffect(() => {
      getFloatingNotifHandler()
    }, [])


    // End useEffect
    

  return (
    <MainWrapper>
        <div className="dropdown">

            {
                (noDisplayChecker()) ?
                <span className='dot'></span>
                : null
            }
            <button className="btn dropdownButton" data-bs-toggle="dropdown">
                  <FontAwesomeIcon icon='bell' className='' />
            </button>
            
                <div className="dropdown-menu dropdownMenuWrapper" onClick={(e) => e.stopPropagation()}>
                <div className='dropdown__wrapper'>
                    <div className='row m-0 p-2 titleWrapper'>
                        <div className='col'>
                            <h5 className='title'>Booking transaction</h5>
                        </div>
                    </div>
                    {
                        (noDisplayChecker()) ?
                        listContent()
                        :
                        <div className='row m-0 p-2'>
                            <div className='col'>
                                <strong className='text-danger'>
                                    There are no booking transactions.
                                </strong>
                            </div>
                        </div>
                    }
                </div>
            </div>
 
        </div>
    </MainWrapper>
  )
}

const mapStateToProps = (state, ownProps) => {
    return {
        seatData: state.seats.seatData,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _getFloatingNotif: (data) => dispatch(
            _getFloatingNotif(data)
        ),
        _bookingCancellation: (data) => dispatch(
            _bookingCancellation(data)
        ),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(FloatingNotification)

const MainWrapper = Styled.div`
    position: fixed;
    right: 30px;
    bottom: 30px;
    .dot {
        height: 15px;
        width: 15px;
        background-color: ${Colors.grenadier};
        border-radius: 50%;
        display: inline-block;
        position: absolute;
        right: -8px;
        top: -8px;
    }
    .dropdown-toggle::after {
        display: none !important; 
    }
    .dropdownButton{
        background: ${Colors.grenadier};
        color: ${Colors.white};
        border-radius: 50%;
        border: 1px solid ${Colors.grenadier};
        padding: 7px 15px;
        font-size: 25px;
        &:focus{
            background: ${Colors.grenadier};
            color: ${Colors.white};
        }
    }
    .dropdownMenuWrapper{
        min-width: 21rem;
        max-height: 450px;
        overflow-y: auto;
        overflow-x: hidden;
        .titleWrapper{
            .title{
                font-weight: bold;
                font-size: 1.2rem;
            }
        }
        .detailsWrapper{
            border: 1px solid ${Colors.cottonSeed};
            border-radius: 10px;
            transition : border 500ms ease-out;
            &:hover{
                border: 1px solid ${Colors.mediumGrey};
                cursor: pointer;
            }
        }
        .alertWarning{
            background: ${Colors.dawnPink};
            border: 1px solid ${Colors.darkPastelRed};
            .exclamationIcon{
                color: ${Colors.darkPastelRed};
                font-size: 20px;
            }
            strong{
                color: ${Colors.darkPastelRed};
            }
        }
        .accordionWrapper{
            display: flex;
            justify-content: space-between;
            align-items: center;
            .hrWrapper{
                hr{
                    border-top: 3px solid ${Colors.gray};
                }
            }
            .arrowWrapper{
                .arrowIcon{
                    background: ${Colors.blackCow};
                    color: ${Colors.white};
                    border-radius: 50%;
                    padding: 3px 3px;
                    &:hover{
                        cursor: pointer;
                    }
                }
                .arrowUpDown{
                    background: ${Colors.blackCow};
                    color: ${Colors.white};
                    border-radius: 50%;
                    padding: 3px;
                    &:hover{
                        cursor: pointer;
                    }
                }
            }
        }
    }

    .dropdown__wrapper {
        z-index: 2;
    }
`