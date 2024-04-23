import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Styled from 'styled-components'
import Colors from "./../../../../Utilities/Styles/Colors";
import Download from "./../../../../Utilities/Images/Overview/Download.svg"
import Bldg from "./../../../../Utilities/Images/Overview/Bldg.svg";
import { _bookingOverview } from '../../../../Store/Actions/Admin/SeatBookingActions';
import moment from "moment";
import { useParams } from "react-router-dom";
import DownloadPDF from '../../../Shared/DownloadPDF';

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
    {
        circle_display: 3,
        text: 'Completed',
        status: 'inactive',
    }
];

const Details = (props) => {

    const { id } = useParams()

    const [overviewList, setOverviewList] = useState([])

    const accordionStatusHandler = (item) => {
        let resIndex = overviewList.findIndex(obj => obj.BookingID === item.BookingID);
        let newList = [...overviewList];
        newList[resIndex] = {
            ...item,
            show: !item.show
        };
        setOverviewList(newList);
    }

    const accordionHandler = () => {
        if (overviewList.length) {
            return overviewList.map((item, i) => (
                <div className='row justify-content-md-center accordionContainer' key={i}>
                    <div className='col-sm-12 col-md-10 col-lg-10'>

                        <div className='accordionWrapper mb-4' onClick={() => accordionStatusHandler(item)}>
                            <strong className='me-3'>{item.BookingID}</strong>
                            <div>
                                <hr />
                            </div>
                            <button className='btn ms-3'>
                                <FontAwesomeIcon icon='angle-down' />
                            </button>
                        </div>

                        <div id={item.BookingID} className={`detailsMainWrapper mb-4 ${item.show ? 'd-block' : 'd-none'} `}>
                            <div className="row ReservationDetails">
                                <div className='col-md-10 m-auto'>

                                    <div className="box">
                                        <div className="boxBorder">
                                            <div className='row RowDownload'>
                                                <div className='col'>
                                                    <h5 className='reservationDetails__header'>Reservation details</h5>
                                                </div>
                                                <div className='col text-end DownloadBtnWrapper'>
                                                    <DownloadPDF 
                                                    // targetElementId={'reservationDetails'}
                                                    targetElementId={item.BookingID}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="scoop scoop3"></div>
                                        <div className="scoop scoop4"></div>
                                    </div>
                                </div>
                            </div>

                            <div className="row EmployeeDetails">
                                <div className='col-md-10 m-auto'>
                                    <div className="box">
                                        <div className="boxBorder">
                                            <div className='row RowDownload'>
                                                <div className='row mb-4'>
                                                    <div className='col-12'>
                                                        <h5 className='employeeDetails__header'>Employee details</h5>
                                                    </div>
                                                </div>
                                                <div className='row'>
                                                    <div className='col'>
                                                        <span className='text-secondary'>Employee name:</span>
                                                        <p className='detailValue'>{item.FullName}</p>

                                                        <span className='text-secondary'>Department:</span>
                                                        <p className='detailValue'>{item.vcGroupDesc}</p>
                                                    </div>
                                                    <div className='col'>
                                                        <span className='text-secondary'>Position:</span>
                                                        <p className='detailValue'>{item.Position}</p>
                                                    </div>
                                                    <div className='col'>
                                                        <span className='text-secondary'>Line of Service:</span>
                                                        <p className='detailValue'>{item.LoS}</p>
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
                                <div className='col-md-10 m-auto'>
                                    <div className="box">
                                        <div className="boxBorder">
                                            <div className='row RowDownload'>
                                                <div className='row mb-4'>
                                                    <div className='col-12'>
                                                        <h5 className='seatReservation__header'>Seat reservation</h5>
                                                    </div>
                                                </div>
                                                <div className='row m-0 mb-5'>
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
                                                            <strong className='detailValue'>{item.OfficeName}</strong>
                                                        </div>
                                                        <div>
                                                            <span className='me-2 text-secondary'>Seat location:</span>
                                                            <strong className='detailValue'>{item.Loc}</strong>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className='row m-0 align-items-center'>
                                                    <div className='col-7'>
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
                                                                        <small>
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
                                                                        <small>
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

                                            </div>
                                        </div>
                                        <div className="scoop scoop1"></div>
                                        <div className="scoop scoop2"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            ));
        }
    }


    useEffect(() => {
    props._bookingOverview({
        id: id
    })
    .then(res => {
        setOverviewList(res.data)
    })
    }, [])

    useEffect(() => {
        console.log(overviewList)
      }, [overviewList])

    useEffect(() => {
        
        props.MILESTONE_LIST(mileStone)
    }, [])
    

    return (
        <MainWrapper className='container-fluid mb-5'>
            <div className='container'>

                <div className='row mb-5 mt-5'>
                    <h3 className='bookingDetails'>Booking details</h3>
                    <p>
                        Below are the details of the reservation/s. Notification email are sent to the employee's reserved by the admin.
                    </p>
                </div>
                <div id='reservationDetails'>
                    {accordionHandler()}
                </div>
                
                
            </div>
        </MainWrapper>
    )
}

const mapStateToProps = (state, ownProps) => {
    return {
        markPresent: state.shared.markPresent,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _bookingOverview: (data) => dispatch(
            _bookingOverview(data)
        ),
        MILESTONE_LIST: (data) => dispatch({
            type: "MILESTONE_LIST",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Details)

const MainWrapper = Styled.div`
    .f16 {
        font-size:16px;
    }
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
                &:hover{
                    cursor: pointer;
                }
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

    .detailValue {
        font-size: 18px;
        font-weight: 500;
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