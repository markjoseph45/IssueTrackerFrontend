import React, { useState, useEffect, useRef } from 'react'
import { CalendarPicker } from 'appkit-react-datepicker';
import { connect } from 'react-redux';
import moment from "moment";
import Time from "./../Shared/Time";
import Styled from 'styled-components';
import Colors from "./../../Utilities/Styles/Colors";
import { checkUserRole, checkUser } from "./../Security/AuthUser";

const initStartTime = {
    hh: { label: '00', value: '00' },
    mm: { label: '00', value: '00' },
    aa: { label: 'AM', value: 'AM' }
};

const initEndTime = {
    hh: { label: '00', value: '00' },
    mm: { label: '00', value: '00' },
    aa: { label: 'AM', value: 'AM' }
};

const FormDate = (props) => {

    
    const { activeOffice, seats, type, errors, parkingSeatData, bookingType } = props;
    const [startTime, setStartTime] = useState(initStartTime)
    const [endTime, setEndTime] = useState(initEndTime)

    let reqDateInit = Object.keys(parkingSeatData).length ? new Date(parkingSeatData.reqDate) : null

    // start handlers
    const dateHandler = (e) => {
        var date = new Date(e);
        var reqDate = moment(date).format('YYYY-MM-DD');
        console.log('reqDate',reqDate)

        if(type === 'admin'){
            props.SEAT_BOOKING_DATA({
                ...seats,
                reqDate: reqDate
            });
        }else{
            props.SEAT_DATA({
                ...seats,
                reqDate: reqDate
            });
        }
    }

    const timeHandlers = (timeType) => {
        let date = seats.reqDate;
        let hh = timeType.hh.value;
        let mm = timeType.mm.value;
        let aa = timeType.aa.value;
        var newDate = new Date(`${date} ${hh}:${mm} ${aa}`);
        var timeData = moment(newDate).format('hh:mm A');
        if (timeData !== 'Invalid date') {
            let timeOpt = (timeType === startTime) ? 'reqTimeIn' : 'reqTimeOut'
            let newData = {
                ...seats,
                [timeOpt]: timeData
            }
            if (type === 'admin') {
                props.SEAT_BOOKING_DATA(newData);
            } else {
                props.SEAT_DATA(newData);
            }
        }
    }

    // end handlers


    // start useEffect

    useEffect(() => {
        timeHandlers(startTime)
    }, [startTime])

    useEffect(() => {
        timeHandlers(endTime)
    }, [endTime])
    
    // end useEffect

    // Get today to set mindate as today //
    let today = new Date();
    let bookingLimit = null;
    today = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if(bookingType === 'Parking'){
        bookingLimit = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5);
    }
    // if (checkUserRole([1]) && ['GOS', 'BWN'].includes(checkUser().Group)){
    //     bookingLimit = null;
    // }


    const calendarDisableHandler = () => {
        return (!Object.keys(activeOffice).length || Object.keys(parkingSeatData).length) ? true : false
    }

  return (
        <MainWrapper className='row'>
            <div className='col-sm-12 col-md-4 col-lg-5 mb-3 datePickerWrapper'>
                <label className="form-label">
                    Date
                    <span className='asterisk'>*</span>
                </label>
                <CalendarPicker 
                    // className="form-select"
                    format="mm/dd/yyyy" 
                    placeholder="MM/DD/YYYY" 
                    editable
                    onChange={(e) => dateHandler(e)} 
                    minDate={today}
                    maxDate={bookingLimit}
                    value={reqDateInit}
                    disabled={calendarDisableHandler()} 
                />

                <small className='text-danger'>{('reqDate' in errors) ? errors.reqDate[0] : null}</small>
            </div>
            {/* <div className='col-sm-12 col-md-4 col-lg-3 mb-3 timepickerWrapper'> */}
            <div className='mb-3 timepickerWrapper'>
                <label className="form-label">
                    Start time
                    <span className='asterisk'>*</span>
                </label>

                <div className='startTimeWrapper'>
                {(!seats.reqDate) ? (<div className='overlay'></div>) : ('')}
                    <Time time={startTime}
                        className='disable'
                        options={'hour'}
                        changeTime={(e) => setStartTime({
                            ...startTime,
                            hh: { label: e.value, value: e.value }
                        })}
                        timeStyles={'hour'}
                        isDisabled={!seats.reqDate} />
                    <button className='btn colonSeparator'>
                        :
                    </button>
                    <Time time={startTime}
                        options={'minute'}
                        changeTime={(e) => setStartTime({
                            ...startTime,
                            mm: { label: e.value, value: e.value }
                        })}
                        timeStyles={'minute'}
                        isDisabled={startTime.hh.value === '00'} />
                    <button className='btn colonSeparator'>
                        :
                    </button>
                    <Time time={startTime}
                        options={'meridian'}
                        changeTime={(e) => setStartTime({
                            ...startTime,
                            aa: { label: e.value, value: e.value }
                        })}
                        timeStyles={'meridian'}
                        isDisabled={startTime.hh.value === '00'} />
                </div>
                <small className='text-danger'>{('reqTimeIn' in errors) ? errors.reqTimeIn[0] : null}</small>
            </div>

            <div className='col-sm-12 col-md-4 col-lg-3 mb-3 timepickerWrapper'>
                <label className="form-label">
                    End time (Maximum of 11:30 PM)
                    <span className='asterisk'>*</span>
                </label>

                <div className='startTimeWrapper'>
                {(!seats.reqDate) ? (<div className='overlay'></div>) : ('')}
                    
                    <Time time={endTime}
                        options={'hour'}
                        changeTime={(e) => setEndTime({
                            ...endTime,
                            hh: { label: e.value, value: e.value }
                        })}
                        timeStyles={'hour'}
                        isDisabled={!seats.reqDate} />
                    <button className='btn colonSeparator'>
                        :
                    </button>
                    <Time time={endTime}
                        options={'minute'}
                        changeTime={(e) => setEndTime({
                            ...endTime,
                            mm: { label: e.value, value: e.value }
                        })}
                        timeStyles={'minute'}
                        isDisabled={endTime.hh.value === '00'} />
                    <button className='btn colonSeparator'>
                        :
                    </button>
                    <Time time={endTime}
                        options={'meridian'}
                        changeTime={(e) => setEndTime({
                            ...endTime,
                            aa: { label: e.value, value: e.value }
                        })}
                        timeStyles={'meridian'}
                        isDisabled={endTime.hh.value === '00'} />
                </div>
                <small className='text-danger'>{('reqTimeOut' in errors) ? errors.reqTimeOut[0] : null}</small>
            </div>
        </MainWrapper>
  )
}

const mapStateToProps = (state, ownProps) => {
    return {
        activeOffice: state.shared.activeOffice,
        parkingSeatData: state.seats.parkingSeatData,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        MILESTONE_LIST: (data) => dispatch({
            type: "MILESTONE_LIST",
            payload: data
        }),
        SEAT_BOOKING_DATA: (data) => dispatch({
            type: "SEAT_BOOKING_DATA",
            payload: data
        }),
        SEAT_DATA: (data) => dispatch({
            type: "SEAT_DATA",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(FormDate)


const MainWrapper = Styled.div`
    .startTimeWrapper{
        position: relative;
        display: flex;
        /* z-index: 1; */

        .colonSeparator{
            border: none;
            border-top: 1px solid ${Colors.cottonSeed};
            border-bottom: 1px solid ${Colors.cottonSeed};
            // background: #F2F2F2;
            border-radius: 0;
            /* padding: 0; */
            /* width: 15px; */
            z-index: 0;
            &:hover{
                cursor: default;
            }
        }
    }

    .overlay {
            position: absolute;
            top: 0;
            left: 0;
            bottom: 0;
            right: 3px;
            z-index: 10;
            background: #727272;
            opacity: 0.1;
    }

    .datePickerWrapper{
        width: 41.66666667%;
        @media only screen and (max-width: 1400px) {
            flex: 0 0 auto;
            width: 33.33333333%;
        }
        .a-calendar{
            height: 45px;
            .react-date-picker{
                width: 100%;
                height: 45px;
                .a-date-picker-header{
                    width: 100%;
                    height: 45px;
                    .a-date-picker-header-date-input{
                        &.open{
                            box-shadow: none;
                        }
                    }
                    &.disabled input{
                        cursor: default !important;
                        background-color: #F2F2F2 !important;
                    }
                }
                .a-date-picker-header-date-input{
                    height: 45px;
                    background: ${Colors.white};
                    border-radius: 4px;
                    border: 1px solid ${Colors.cottonSeed};
                    padding-left: 35px;
                    &:focus{
                        box-shadow: none;
                    }
                }
                .a-calender-picker-button{
                    right: initial;
                    bottom: 35%;
                    left: 10px;
                    span{
                        color: ${Colors.grenadier};
                    }
                }
            }
        }
    }



    .timepickerWrapper{
        width: 295px;


        .dateGroupWrapper{
            height: 45px;
        }
        .hourBtn{
            border: 1px solid ${Colors.cottonSeed};
            border-right: none;
            border-top-right-radius: 0;
            border-bottom-right-radius: 0;
            ul{
                min-width: auto;
            }
            button{
                width: 76px;
                &:focus{
                    border-color: transparent;
                }
            }
        }
        .colonBtnWrapper{
            border: 1px solid ${Colors.cottonSeed};
            border-left: none;
            border-right: none;
            border-radius: 0;
            button{
                &:hover{
                    cursor: default;
                }
            }
        }

        .minuteBtn{
            border: 1px solid ${Colors.cottonSeed};
            border-left: none;
            border-right: none;
            border-radius: 0;
            ul{
                min-width: auto;
            }
            button{
                width: 76px;
                &:focus{
                    border-color: transparent;
                }
            }
        }
        .meridianBtn{
            border: 1px solid ${Colors.cottonSeed};
            border-left: none;
            border-top-left-radius: 0;
            border-bottom-left-radius: 0;
            ul{
                min-width: auto;
            }
            button{
                width: 76px;
                &:focus{
                    border-color: transparent;
                }
            }
        }
    }

    .a-calendar {

        .react-calendar {
            width: 390px;
            height: 332px;
            padding: 30px 50px;
        }

        .r-c-nav-bar {
            margin-bottom: 12px;
        }

        .a-center-button {
            font-size: 18px !important;
            font-weight: 700  !important;
        }

        .r-c-tile {
            font-size: 16px;
            font-weight: normal;
        }

        .r-c-single-weekday {
            font-size: 16px;
            font-weight: 700;
        }

        .a-center-button {
            font-size: 18px;
            font-weight: 700;
        }

        .r-c-nav-prev-button,
        .r-c-nav-next-button {
            color: #D04A02;
        }
    }
    
    @media only screen and (max-width: 600px) {
        .a-calendar{
            .react-date-picker{
                min-width: 340%;
                .react-calendar{
                    height: auto;
                    padding: 0;
                    width: 100%;
                }
            }
        }
    }
`