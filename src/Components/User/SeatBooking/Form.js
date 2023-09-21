import React, { useState, useEffect, useRef } from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import Milestone from "./../../Shared/Milestone";
import AvailableSeats from "./AvailableSeats";
import { CalendarPicker } from 'appkit-react-datepicker';
import Squares from "./../../../Utilities/Images/Homepage/Squares.svg";
import { connect } from 'react-redux';
import { getSeatCode, getSeatCodePagination, getSeatlocations, saveSeatBooking } from '../../../Store/Actions/User/SeatActions';
import moment from "moment";
import Select from 'react-select'
import { useNavigate, Link } from "react-router-dom";

const minuteOptions = [
    { value: '00', label: '00' },
    { value: '30', label: '30' }
];

const meridianOptions = [
    { value: 'AM', label: 'AM' },
    { value: 'PM', label: 'PM' }
];

const mileStone = [
    {
        circle_display: 1,
        text: 'Request form',
        status: 'active',
    },
    {
        circle_display: 2,
        text: 'Booking confirmed',
        status: 'inactive',
    },
    {
        circle_display: 3,
        text: 'Completed',
        status: 'inactive',
    }
];

const seatDataInit = {
    reqEmail: 'ronald.reyuez.contreras@pwc.com',
    reqGUID: 'rcontreras012',
    reqOffice: '',
    reqDate: '',
    reqTimeIn: '',
    reqTimeOut: '',
    reqSeatLocation: '',
    seatID: ''
};

const Form = (props) => {

    const { seatData, seatLocationList, seatCodeList, activeOffice } = props;

    const navigate = useNavigate();

    const [timeOptions, setTimeOptions] = useState([]);
    const [errors, setErrors] = useState({});
    const [seatLocationOptions, setSeatLocationOptions] = useState([])
    const [seatCodeOptions, setSeatCodeOptions] = useState([])
    const [seatID, setSeatID] = useState('')
    const [reqSeatLocation, setReqSeatLocation] = useState('')
    const [submitStatus, setSubmitStatus] = useState(false)

    const [startTime, setStartTime] = useState({
        hh: { label: '00', value: '00' },
        mm: { label: '00', value: '00' },
        aa: { label: 'AM', value: 'AM' }
    })

    const [endTime, setEndTime] = useState({
        hh: { label: '00', value: '00' },
        mm: { label: '00', value: '00' },
        aa: { label: 'AM', value: 'AM' }
    })

    // Start react-select styles
    const globalTimeStyles = {
        background: Colors.white,
        borderColor: Colors.cottonSeed,
        minHeight: '45px',
        height: '45px',
        boxShadow: 'none',
        '&:hover': {
            borderColor: Colors.cottonSeed
        }
    }

    const hourTimeStyles = {
        control: (provided, state) => ({
            ...provided,
            ...globalTimeStyles,
            borderRight: 'none',
            borderTopRightRadius: '0',
            borderBottomRightRadius: '0',
        }),
        indicatorSeparator: state => ({
            display: 'none',
        }),
        dropdownIndicator: state => ({
            ...state,
            padding: '5px'
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected ? Colors.grenadier : Colors.white,
            padding: '5px',
            // textAlign: 'center'
        }),
    };


    const handleSelectChange = (selected) => {
        setSeatID(selected);
    };


    const minuteTimeStyles = {
        control: (provided, state) => ({
            ...provided,
            ...globalTimeStyles,
            borderRight: 'none',
            borderLeft: 'none',
            borderTopRightRadius: '0',
            borderBottomRightRadius: '0',
            borderTopLeftRadius: '0',
            borderBottomLeftRadius: '0',
        }),
        indicatorSeparator: state => ({
            display: 'none',
        }),
        dropdownIndicator: state => ({
            ...state,
            padding: '5px'
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected ? Colors.grenadier : Colors.white,
            padding: '5px',
        }),
    };

    const meredianTimeStyles = {
        control: (provided, state) => ({
            ...provided,
            ...globalTimeStyles,
            borderLeft: 'none',
            borderTopLeftRadius: '0',
            borderBottomLeftRadius: '0',
        }),
        indicatorSeparator: state => ({
            display: 'none',
        }),
        dropdownIndicator: state => ({
            ...state,
            padding: '5px'
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected ? Colors.grenadier : Colors.white,
            padding: '5px',
        }),
    };

    const defaultSelectStyles = {
        control: (provided, state) => ({
            ...provided,
            ...globalTimeStyles,
        }),
        indicatorSeparator: state => ({
            display: 'none',
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected ? Colors.grenadier : Colors.white,
            padding: '5px',
        }),
    };

    // End react-select styles

    // Start Handlers
    const seatLocationHandler = (selected) => {

        setReqSeatLocation(selected);

        props.SEAT_DATA({
            ...seatData,
            reqSeatLocation: selected.value,
            seatID: '' // uncomment
        });
        setSeatID("");
        props.getSeatCode(selected.value); // uncomment

        // get seat pagination
        props.getSeatCodePagination({
            seatlocation: selected.value,
            page: 1
        })
    }

    const dateHandler = (e) => {
        var date = new Date(e);
        var reqDate = moment(date).format('YYYY-MM-DD');
        props.SEAT_DATA({
            ...seatData,
            reqDate: reqDate
        });
    }

    const submitHandler = () => {
        setSubmitStatus(true)
        props.saveSeatBooking(seatData)
        .then(res => {
            setSubmitStatus(false)
            if(res.data.passed === false){
                setErrors(res.data.errors);
            }else{
                setErrors({});
                return navigate(`/user/seat_booking/overview/${seatData.reqDate}`)
            }
        })
    }


    const submitReadyHandler = () => {
        return Object.values(seatData).every(v => v);
    }

    // End Handlers


    // Start useEffect

    useEffect(() => {
        if (Object.keys(activeOffice).length){
            setReqSeatLocation("");
            setSeatID("");
            props.SEAT_DATA({
                ...seatData,
                reqSeatLocation: '',
                seatID: ''
            });
            props.SEAT_PAGINATION({})
            props.getSeatlocations(activeOffice.OfficeLoc)
        }
    }, [activeOffice])
    

    useEffect(() => {
        let hourArray = [];
        for (let i = 1; i < 13; i++) {
            let hh = (i < 10) ? `0${i}` : `${i}`;
            hourArray.push({ value: hh, label: hh })
        }
        setTimeOptions(hourArray)
    }, [])

    useEffect(() => {
        let date = seatData.reqDate;
        let hh = startTime.hh.value;
        let mm = startTime.mm.value;
        let aa = startTime.aa.value;
        var newDate = new Date(`${date} ${hh}:${mm} ${aa}`);
        var startTimeData = moment(newDate).format('hh:mm A');
        if (startTimeData !== 'Invalid date'){
            props.SEAT_DATA({
                ...seatData,
                reqTimeIn: startTimeData
            });
        }
    }, [startTime])


    useEffect(() => {
        let locationArray = []
        seatLocationList.forEach(item => {
            locationArray.push({ label: item.SeatLocation, value: item.SeatLocation })
        });
        setSeatLocationOptions(locationArray)
    }, [seatLocationList])

    useEffect(() => {
        let codeArray = []
        seatCodeList.forEach(item => {
            codeArray.push({ label: item.SeatID, value: item.SeatID })
        });
        setSeatCodeOptions(codeArray)
    }, [seatCodeList])

    useEffect(() => {
        let date = seatData.reqDate;
        let hh = endTime.hh.value;
        let mm = endTime.mm.value;
        let aa = endTime.aa.value;
        var newDate = new Date(`${date} ${hh}:${mm} ${aa}`);
        var endTimeData = moment(newDate).format('hh:mm A');
        if (endTimeData !== 'Invalid date') {
            props.SEAT_DATA({
                ...seatData,
                reqTimeOut: endTimeData
            });
        }
    }, [endTime])

    useEffect(() => {
        if (seatID) {
            props.SEAT_DATA({
                ...seatData,
                seatID: seatID.value
            });
        }
    }, [seatID])

    useEffect(() => {
      props.MILESTONE_LIST(mileStone)
    }, [])

    useEffect(() => {
        props.SEAT_DATA(seatDataInit);
        setSeatCodeOptions([])
    }, [])

    // End useEffect

    
  return (
    <MainWrapper className='container-fluid'>
        <img src={Squares} alt="" className='SquareImg' />
        <div className='container'>
            <div className='formWrapper'>
                
                <Milestone/>

                <div className='row formHeader'>
                    <div className='col mt-5'>
                        {/* <Link to={'/user/seat_booking/overview/2023-09-21'}>Link</Link> */}
                        <h4>Book a seat</h4>
                        <p>Fill out the required data to be able to proceed with the reservation.</p>
                    </div>
                </div>

                <div className='row formContent mt-4'>
                    <div className='col-sm-12 col-md-9'>
                        <div className='row'>
                            <div className='col-sm-12 col-md-4 col-lg-4 mb-3 datePickerWrapper'>
                                <label className="form-label">
                                    Date
                                    <span className='asterisk'>*</span>
                                </label>
                                <CalendarPicker format="mm/dd/yyyy" placeholder="MM/DD/YYYY" editable
                                onChange={(e) => dateHandler(e)} disabled={!Object.keys(activeOffice).length} />
                                <small className='text-danger'>{('reqDate' in errors) ? errors.reqDate[0] : null}</small>
                            </div>
                            <div className='col-sm-12 col-md-4 col-lg-4 mb-3 timepickerWrapper'>
                                <label className="form-label">
                                    Start time
                                    <span className='asterisk'>*</span>
                                </label>
                                
                                <div className='startTimeWrapper'>
                                    <Select options={timeOptions}
                                        placeholder='00'
                                        styles={hourTimeStyles}
                                        isSearchable={false}
                                        onChange={(e) => setStartTime({
                                            ...startTime,
                                            hh: { label: e.value, value: e.value }
                                        })}
                                        defaultValue={startTime.hh}
                                        isDisabled={!seatData.reqDate} />
                                    <button className='btn colonSeparator'>
                                        :
                                    </button>
                                    <Select options={minuteOptions}
                                          placeholder='00'
                                          styles={minuteTimeStyles}
                                          isSearchable={false}
                                          onChange={(e) => setStartTime({
                                              ...startTime,
                                              mm: { label: e.value, value: e.value }
                                          })}
                                          defaultValue={startTime.mm}
                                          isDisabled={startTime.hh.value === '00'} />
                                    <button className='btn colonSeparator'>
                                        :
                                    </button>
                                    <Select options={meridianOptions}
                                        placeholder='AM'
                                        styles={meredianTimeStyles}
                                        isSearchable={false}
                                        onChange={(e) => setStartTime({
                                            ...startTime,
                                            aa: { label: e.value, value: e.value }
                                        })}
                                        defaultValue={startTime.aa}
                                        isDisabled={startTime.hh.value === '00'} />
                                </div>
                                <small className='text-danger'>{('reqTimeIn' in errors) ? errors.reqTimeIn[0] : null}</small>

                            </div>
                            <div className='col-sm-12 col-md-4 col-lg-4 mb-3 timepickerWrapper'>
                                <label className="form-label">
                                    End time
                                    <span className='asterisk'>*</span>
                                </label>
                                
                                <div className='startTimeWrapper'>
                                    <Select options={timeOptions}
                                        placeholder='00'
                                        styles={hourTimeStyles}
                                        isSearchable={false}
                                        onChange={(e) => setEndTime({
                                            ...endTime,
                                            hh: { label: e.value, value: e.value }
                                        })}
                                        defaultValue={endTime.hh}
                                        isDisabled={!seatData.reqTimeIn} />
                                    <button className='btn colonSeparator'>
                                        :
                                    </button>
                                    <Select options={minuteOptions}
                                        placeholder='00'
                                        styles={minuteTimeStyles}
                                        isSearchable={false}
                                        onChange={(e) => setEndTime({
                                            ...endTime,
                                            mm: { label: e.value, value: e.value }
                                        })}
                                        defaultValue={endTime.mm}
                                        isDisabled={endTime.hh.value === '00'} />
                                    <button className='btn colonSeparator'>
                                        :
                                    </button>
                                    <Select options={meridianOptions}
                                        placeholder='AM'
                                        styles={meredianTimeStyles}
                                        isSearchable={false}
                                        onChange={(e) => setEndTime({
                                            ...endTime,
                                            aa: { label: e.value, value: e.value }
                                        })}
                                        defaultValue={endTime.aa}
                                        isDisabled={endTime.hh.value === '00'} />
                                </div>
                                <small className='text-danger'>{('reqTimeOut' in errors) ? errors.reqTimeOut[0] : null}</small>

                            </div>
                        </div>
                        
                    </div>

                    <div className='col-12 hrWrapper'>
                        <hr />
                    </div>

                    <div className='col-sm-12 col-md-9'>
                        <div className='row seatWrapper'>

                            <div className='col-sm-12 col-md-4 col-lg-4 mb-3'>
                                <label className="form-label">
                                    Seat location
                                    <span className='asterisk'>*</span>
                                </label>
                                  <Select options={seatLocationOptions}
                                      placeholder='Select seat location'
                                      styles={defaultSelectStyles}
                                      isSearchable={false}
                                      onChange={seatLocationHandler}
                                      value={reqSeatLocation}
                                      isDisabled={!seatData.reqDate || !seatData.reqTimeIn || !seatData.reqTimeOut} />
                            </div>

                            <div className='col-sm-12 col-md-4 col-lg-4 mb-3'>
                                <label className="form-label">
                                    Seat number
                                    <span className='asterisk'>*</span>
                                </label>

                                  <Select options={seatCodeOptions}
                                      placeholder='Select seat number'
                                      styles={defaultSelectStyles}
                                      isSearchable={false}
                                      onChange={handleSelectChange}
                                      value={seatID}
                                      isDisabled={!seatData.reqSeatLocation && !seatCodeOptions.length} />

                                  <small className='text-danger'>{('seatID' in errors) ? errors.seatID[0] : null}</small>

                            </div>

                        </div>
                    </div>

                    <div className='col-12 hrWrapper'>
                        <hr />
                    </div>

                </div>

                <AvailableSeats/>

                <div className='row submitBtn mt-5'>
                    <div className='col text-end'>
                        <button type='button' className='btn btn-inline'
                              onClick={() => submitHandler()}
                              disabled={!submitReadyHandler()}>
                              {
                                (submitStatus) ? <span className="spinner-border spinner-border-sm me-2"></span> : null
                              }
                            Submit request
                        </button>
                    </div>
                </div>

            </div>
        </div>
    </MainWrapper>
  )
}


const mapStateToProps = (state, ownProps) => {
    return {
        seatData: state.seats.seatData,
        seatLocationList: state.seats.seatLocationList,
        seatCodeList: state.seats.seatCodeList,
        activeOffice: state.offices.activeOffice,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        getSeatlocations: (data) => dispatch(
            getSeatlocations(data)
        ),
        getSeatCode: (data) => dispatch(
            getSeatCode(data)
        ),
        getSeatCodePagination: (data) => dispatch(
            getSeatCodePagination(data)
        ),
        SEAT_DATA: (data) => dispatch({
            type: "SEAT_DATA",
            payload: data
        }),
        saveSeatBooking: (data) => dispatch(
            saveSeatBooking(data)
        ),
        SEAT_PAGINATION: (data) => dispatch({
            type: "SEAT_PAGINATION",
            payload: data
        }),
        MILESTONE_LIST: (data) => dispatch({
            type: "MILESTONE_LIST",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Form)


const MainWrapper = Styled.div`
    margin-top: 10rem;
    background-image: url(${Squares});
    background-position: right bottom;
    background-repeat: no-repeat;
    .SquareImg{
        position: absolute;
        z-index: -1;
    }
    .formWrapper{
        background: ${Colors.white};
        border-radius: 24px;
        border: 1px solid ${Colors.gainsboroSolid};
        padding: 4rem;
        .formHeader{
            h4{
                font-size: 26px;
                font-weight: 600;
            }
        }
        .formContent{
            label{
                font-weight: 600;
            }
            .datePickerWrapper{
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
            .startTimeWrapper{
                display: flex;
                .colonSeparator{
                    border: none;
                    border-top: 1px solid ${Colors.cottonSeed};
                    border-bottom: 1px solid ${Colors.cottonSeed};
                    border-radius: 0;
                    /* padding: 0; */
                    /* width: 15px; */
                    &:hover{
                        cursor: default;
                    }
                }
            }

            .asterisk{
                color: ${Colors.grenadier};
            }
            .hrWrapper{
                hr{
                    color: ${Colors.cottonSeed};
                }
            }
            .seatWrapper{
                select{
                    height: 45px;
                    border-radius: 4px;
                    border: 1px solid ${Colors.cottonSeed};
                    &:focus{
                        outline: none !important;
                        box-shadow: none;
                    }
                }
            }
        }
        .noSeatsWrapper{
            p{
                font-weight: bold;
            }
        }
        .submitBtn{
            button{
                background: ${Colors.grenadier};
                color: ${Colors.white};
                height: 45px;
                padding: 0 30px;
                border-radius: 4px;
            }
        }
    }
`
