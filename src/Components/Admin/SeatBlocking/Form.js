import React, { useEffect, useState, useRef } from 'react'
import Styled from 'styled-components'
import { connect } from 'react-redux';
import moment from "moment";
import Colors from "./../../../Utilities/Styles/Colors";
import Milestone from "./../../Shared/Milestone";
import AvailableSeats from "./AvailableSeats";
import { CalendarPicker, Calendar } from 'appkit-react-datepicker';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Squares from "./../../../Utilities/Images/Homepage/Squares.svg";
import {_getSeatlocations, _getRepeatType, _getReserveTo, _getReserveOption, _saveBlocking} from "../../../Store/Actions/Admin/SeatBlockingActions"
import Select from "../../Shared/Select"
import ModalReason from './ModalReason';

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

const seatBlockDataInit = {
    startDate: '',
    endDate: '',
    repeatTypeId: 1,
    dates: [],
    seatLocationId: null,
    reserveToId: '',
    reserveToValue: '',
    blockingReason: 'default',
    seatsData: [],
}


const Form = (props) => {
    
    const { 
        activeOffice, seatBlockingData, 
        repeatType, selectedRepeat, 
        seatLocationList, reserveOption,
        reserveTo, repeatValue, seatBookingData
    } = props;
    
    const [endDate, setEndDate] = useState(null)
    const [selectedSeatLocation, setSelectedSeatLocation] = useState("")

    // const endDateFormat = moment(endDate).format('MM-DD-YYYY')
    // useEffect(() => {
    //     console.log(endDate)
    // }, [endDate])

    // Initialized fetch data needed
    useEffect(() => {
        props.MILESTONE_LIST(mileStone)
        props.SEAT_BLOCKING_DATA(seatBlockDataInit)
        props._getRepeatType()
        props._getReserveOption()
    }, [])

    // check for activeOffice to get the seatlocation
    useEffect(() => {
        setSelectedSeatLocation("")
        if(Object.keys(activeOffice).length) {

            // props.SEAT_BLOCKING_DATA(seatBlockDataInit)
            props._getSeatlocations(activeOffice.office_id)
        }
    }, [activeOffice])


    const [startDateCustom, setStartDateCustom] = useState(null)
    const [endDateCustom, setEndDateCustom] = useState(null)

    // DATE PICKER
    const dateHandler = (e, datePick) => {
        var date = new Date(e);
        var reqDate = moment(date).format('YYYY-MM-DD');

        if(datePick === 'endDate') {
            setEndDateCustom(e)
            props.SEAT_BLOCKING_DATA({
                ...seatBlockingData,
                endDate: reqDate
            })
        } else if (datePick === 'startDate' && selectedRepeat === 1){
            setEndDate(moment(date).format('MM/DD/YYYY'))
            setStartDateCustom(e)
            props.SEAT_BLOCKING_DATA({
                ...seatBlockingData,
                startDate: reqDate,
                dates: [reqDate]
            })
        }  
        else {
            setStartDateCustom(e)
            props.SEAT_BLOCKING_DATA({
                ...seatBlockingData,
                startDate: reqDate,
                
            })
        }
    }
    
            // Handles the repeat type
    const handleChange = (e) => {
        const selected = repeatType.find(option => option.type === e.target.value)
        const selectedId = selected.id
        setCustomDates([])

        if(selectedId === 1 ) {
            clearCalendar()
            props.SEAT_BLOCKING_DATA({
                ...seatBlockingData,
                dates: [seatBlockingData.startDate],
                repeatTypeId: selectedId,
                endDate: ''
                
            })
        } else if (selectedId === 2) {
            props.SEAT_BLOCKING_DATA({
                ...seatBlockingData,
                dates: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                repeatTypeId: selectedId,
            })
        }
        else if (selectedId === 3) {
            props.SEAT_BLOCKING_DATA({
                ...seatBlockingData,
                dates: [],
                repeatTypeId: selectedId,
            })
        }
        else if (selectedId === 4) {
            props.SEAT_BLOCKING_DATA({
                ...seatBlockingData,
                dates: [],
                repeatTypeId: selectedId,
            })
        } else {
        }
    }

    // Repeat type listener
    // const [isSubscribed, setIsSubscribed] = useState(false);
    const [customDates, setCustomDates] = useState([])
    const [readySubmit, setReadySubmit] = useState(true)

    const handleChangeCheck = (event) => {
        const repeatDay = event.target.name;
        const parentElement = event.target.parentElement;
        if (event.target.checked) {
            parentElement.classList.add("checkbox__active")
            props.SEAT_BLOCKING_DATA({
                ...seatBlockingData,
                dates: [...seatBlockingData.dates, repeatDay],
            })
        } else {
            parentElement.classList.remove("checkbox__active")
            const updateDate = seatBlockingData.dates.filter(e => e !== repeatDay)
            props.SEAT_BLOCKING_DATA({
                ...seatBlockingData,
                dates: updateDate,
            })
        }
    };

    const handleCustomCalendar = (event) => {
        let date = new Date(event);
        let reqDates = moment(date).format('YYYY-MM-DD');
    
        // NEW FORMAT FOR UI
        const newDate = new Date(reqDates)
        const formattedDate = newDate.toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'})
       
        if(seatBlockingData.dates.includes(reqDates)) {
            setCustomDates(prevCustomDates => {
                const updatedDates = prevCustomDates.filter(e => e !== formattedDate);
                return updatedDates.sort((a, b) => new Date(a) - new Date(b)); // Sorting dates in ascending order
            });
            const updateDate = seatBlockingData.dates.filter(e => e !== reqDates)
            props.SEAT_BLOCKING_DATA({
                ...seatBlockingData,
                dates: updateDate,
            })
        } else {
            setCustomDates(prevCustomDates => {
                const updatedDates = [...prevCustomDates, formattedDate];
                return updatedDates.sort((a, b) => new Date(a) - new Date(b)); // Sorting dates in ascending order
            });
            props.SEAT_BLOCKING_DATA({
                ...seatBlockingData,
                dates: [...seatBlockingData.dates, reqDates],
            })
        }        
    }

    const handleChangeSeatLoc = (e) => {
        let seatLocId = Number(e.target.value)
        let location = seatLocationList.find(item => item.id === seatLocId)?.SeatLocation
        setSelectedSeatLocation(location)
       
        props.SEAT_BLOCKING_DATA({
            ...seatBlockingData,
            seatLocationId: seatLocId
        })
    }

    // this handle the reserve to options //
    const handleOptionChange = (e) => {
        const reserveToOptionsId = Number(e.target.value)
        const reserveTo = {reserveTo: reserveToOptionsId}
        if (reserveToOptionsId === 2) {
            // console.log('reserveToOptionsId is 2')
            // props.SEAT_BLOCKING_RESERVETO(
            //     [{option: "Visitor"}]
            // )
            props.SEAT_BLOCKING_DATA({
                ...seatBlockingData,
                reserveToValue: 'Visitor',
                reserveToId: reserveToOptionsId
            })
        }
         else {
            props._getReserveTo(reserveTo)
            props.SEAT_BLOCKING_DATA({
                ...seatBlockingData,
                reserveToId: reserveToOptionsId
            })
        }


    }

    // this handle the reserve to value //
    const handleReserveToValue = (e) => {
        let reserveToValue = e.target.value
        props.SEAT_BLOCKING_DATA({
            ...seatBlockingData,
            reserveToValue: reserveToValue
        })
    }

    function allPropertiesHaveValue(obj) {
        for (const key in obj) {
            if (obj.hasOwnProperty(key)) {
                if (Array.isArray(obj[key]) && obj[key].length === 0 ) {
                    return false
                }
                // if 
                if(seatBlockingData.repeatTypeId === 1) {
                    // If repeatTypeId is 1, disregard checking if endDate is empty or ""
                    if (key === 'endDate' && (obj[key] === '' || obj[key] === null)) {
                        continue;
                    }
                    if (obj[key] === '') {
                        return false; // If any property is empty, return false
                    }
                } else {
                    if (obj[key] === '') {
                        return false; // If any property has default value, return false
                    }
                }
            }
        }
        return true; // If all properties have values, return true
    }
    const allHaveValue = allPropertiesHaveValue(seatBlockingData);
    
    const [modal, setModal] = useState(false);

    const submitRequest = () => {
        if(seatBlockingData.repeatTypeId === 1) {
            props.SEAT_BLOCKING_DATA({
                ...seatBlockingData,
                endDate: seatBlockingData.startDate
            })
        }
        setModal(true);
    };

    // Get today to set mindate as today //
    let today = new Date();
    today = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    const calendarRef = useRef(null);
    const doubleCalendarRef = useRef(null);
    const timeRef = useRef(null);

    const clearCalendar = () => {
        if (calendarRef.current) {
            calendarRef.current.clearValue();
        }
    };

    return (
        <MainWrapper className='container-fluid'>
            <img src={Squares} alt="" className='SquareImg' />
            <div className='container'>
                <div className='formWrapper'>

                    <Milestone />

                    <div className='row formHeader'>
                        <div className='col mt-5'>
                            <h4>Admin utilities - Seat blocking</h4>
                            <p>
                            Fill-out the required inputs to be able to proceed with the seat blocking, all seats on the selected area are displayed including their status of reservation. <br />
                                Note that blocking a reserved seat will remove the reservation of other users.
                            </p>
                        </div>
                    </div>

                    <div className='row formContent mt-4'>
                        <div className='col-12 mb-3'>
                            <div className='row'>
                                <div className='col-sm-12 col-md-4 col-lg-4 mb-3 datePickerWrapper' id='startDate'>
                                    <label className="form-label">
                                        Start date
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <CalendarPicker 
                                    format="mm/dd/yyyy" 
                                    placeholder="MM/DD/YYYY" 
                                    editable 
                                    minDate={today}
                                    onChange={(e) => dateHandler(e, 'startDate')} 
                                    disabled={!Object.keys(activeOffice).length}
                                    />
                                </div>
                                <div className='col-sm-12 col-md-4 col-lg-4 mb-3 datePickerWrapper' id='endDate'>
                                    <label className="form-label">
                                        End date
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <CalendarPicker 
                                    ref={calendarRef}
                                    format="mm/dd/yyyy" 
                                    placeholder={(seatBlockingData.startDate && seatBlockingData.repeatTypeId === 1) ? endDate: "MM/DD/YYYY" }
                                    editable 
                                    minDate={today}
                                    className='endDatePicker'
                                    onChange={(e) => dateHandler(e, 'endDate')} 
                                    disabled={!seatBlockingData.startDate || seatBlockingData.repeatTypeId === 1}
                                    />
                                    
                                </div>
                                <div className='col-sm-12 col-md-4 col-lg-4 mb-3 repeatWrapper'>
                                    <label className="form-label">
                                        Repeat
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <select 
                                        className="form-select repeatInput" 
                                        name='item-selected' 
                                        disabled={!seatBlockingData.startDate}
                                        onChange={handleChange} >
                                        {repeatType.map(option => (
                                            <option key={option.id} value={option.type}>
                                                {option.type}
                                            </option>
                                        )

                                        )}
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className='col-12 mb-3'>
                            { selectedRepeat === 1 ? ("") 
                            : selectedRepeat === 2 ?
                                (<div>
                                    <label className="form-label">Daily</label>
                                    <p>Select Saturday or Sunday if applicable for daily occurrence.</p>
                                    <div className='badgeWrapper'>
                                        <div className='checkbox__container'>
                                            <span className="badge">Monday</span>
                                            <span className="badge ">Tuesday</span>
                                            <span className="badge ">Wednesday</span>
                                            <span className="badge ">Thursday</span>
                                            <span className="badge ">Friday</span>
                                            <label htmlFor="Saturday--daily" className='checkbox__label checkbox__label--Saturday--daily '>
                                                    <FontAwesomeIcon icon='check' className='checkbox__icon' />
                                                    Saturday
                                                    <input
                                                        type="checkbox"
                                                        // value={isSubscribed}
                                                        onChange={handleChangeCheck}
                                                        id="Saturday--daily"
                                                        name="Saturday"
                                                        className='checkbox_input d-none'
                                                        />
                                                </label>

                                                <label htmlFor="Sunday--daily" className='checkbox__label checkbox__label--Sunday '>
                                                    <FontAwesomeIcon icon='check' className='checkbox__icon' />
                                                    Sunday
                                                    <input
                                                        type="checkbox"
                                                        // value={isSubscribed}
                                                        onChange={handleChangeCheck}
                                                        id="Sunday--daily"
                                                        name="Sunday"
                                                        className='checkbox_input d-none'
                                                        />
                                                </label>
                                        </div>
                                        
                                    </div>
                                </div>)
                            : selectedRepeat === 3 ?
                                (<div>
                                    <label className="form-label">Weekly</label>
                                    <p>Select specific day/s applicable for weekly occurrence.</p>
                                    <div className='badgeWrapper'>
                                        <div className='checkbox__container'>
                                            <label htmlFor="Monday" className='checkbox__label checkbox__label--monday '>
                                                <FontAwesomeIcon icon='check' className='checkbox__icon' />
                                                Monday
                                                <input
                                                    type="checkbox"
                                                    // value={isSubscribed}
                                                    onChange={handleChangeCheck}
                                                    id="Monday"
                                                    name="Monday"
                                                    className='checkbox_input d-none'
                                                    />
                                            </label>
                                            <label htmlFor="Tuesday" className='checkbox__label checkbox__label--Tuesday '>
                                                <FontAwesomeIcon icon='check' className='checkbox__icon' />
                                                Tuesday
                                                <input
                                                    type="checkbox"
                                                    // value={isSubscribed}
                                                    onChange={handleChangeCheck}
                                                    id="Tuesday"
                                                    name="Tuesday"
                                                    className='checkbox_input d-none'
                                                    />
                                            </label>
                                            <label htmlFor="Wednesday" className='checkbox__label checkbox__label--Wednesday '>
                                                <FontAwesomeIcon icon='check' className='checkbox__icon' />
                                                Wednesday
                                                <input
                                                    type="checkbox"
                                                    // value={isSubscribed}
                                                    onChange={handleChangeCheck}
                                                    id="Wednesday"
                                                    name="Wednesday"
                                                    className='checkbox_input d-none'
                                                    />
                                            </label>
                                            <label htmlFor="Thursday" className='checkbox__label checkbox__label--Thursday '>
                                                <FontAwesomeIcon icon='check' className='checkbox__icon' />
                                                Thursday
                                                <input
                                                    type="checkbox"
                                                    // value={isSubscribed}
                                                    onChange={handleChangeCheck}
                                                    id="Thursday"
                                                    name="Thursday"
                                                    className='checkbox_input d-none'
                                                    />
                                            </label>

                                            <label htmlFor="Friday" className='checkbox__label checkbox__label--Friday '>
                                                <FontAwesomeIcon icon='check' className='checkbox__icon' />
                                                Friday
                                                <input
                                                    type="checkbox"
                                                    // value={isSubscribed}
                                                    onChange={handleChangeCheck}
                                                    id="Friday"
                                                    name="Friday"
                                                    className='checkbox_input d-none'
                                                    />
                                            </label>

                                            <label htmlFor="Saturday--weekly" className='checkbox__label checkbox__label--Saturday--weekly '>
                                                <FontAwesomeIcon icon='check' className='checkbox__icon' />
                                                Saturday
                                                <input
                                                    type="checkbox"
                                                    // value={isSubscribed}
                                                    onChange={handleChangeCheck}
                                                    id="Saturday--weekly"
                                                    name="Saturday"
                                                    className='checkbox_input d-none'
                                                    />
                                            </label>

                                            <label htmlFor="Sunday--weekly" className='checkbox__label checkbox__label--Sunday '>
                                                <FontAwesomeIcon icon='check' className='checkbox__icon' />
                                                Sunday
                                                <input
                                                    type="checkbox"
                                                    // value={isSubscribed}
                                                    onChange={handleChangeCheck}
                                                    id="Sunday--weekly"
                                                    name="Sunday"
                                                    className='checkbox_input d-none'
                                                    />
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                )
                            : selectedRepeat === 4 ?
                                (<>
                                    <label className="form-label">Custom</label>
                                    <p>Select specific dates applicable within the selected start and end date.</p>                                    
                                    <div className='custom'> 
                                            
                                        <div className='custom__calendar-wrap'>
                                            <Calendar 
                                            selectRange={false} 
                                            format="mm/dd/yyyy"
                                            onChange={(e) => handleCustomCalendar(e)}
                                            disabled={!endDateCustom}
                                            minDate={startDateCustom}
                                            maxDate={(endDateCustom)}
                                            />                                   
                                        </div>                      
                                        <div className='custom__selected'>
                                            <div className='custom__selected-text'>Selected</div> 
                                            
                                            <div className='custom__selected-item-wrap'>
                                                {customDates.length > 0 && customDates.map((date, index) => (
                                                <div className='custom__selected-item' key={index}>{date}</div>
                                                ))}
                                            </div>

                                        </div>

                                    </div>                                
                                </>
                                )
                            : ("")
                            }
                        </div>

                        <div className='col-12 hrWrapper'>
                            <hr />
                        </div>

                        <div className='col-10'>
                            <div className='row seatWrapper'>
                                <div className='col-sm-12 col-md-4 col-lg-6 mb-3'>
                                    <label className="form-label">
                                        Seat location
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <select 
                                        className="form-select form-select__seat-location" 
                                        onChange={handleChangeSeatLoc}
                                        defaultValue={'default'}
                                        disabled={!seatBlockingData.startDate || !seatBlockingData.dates.length}
                                    >
                                        <option 
                                        // value='default' 
                                        className='d-none'>Select seat location</option>
                                        {seatLocationList.map(option => (
                                            <option key={option.id} value={option.id}>
                                                {option.SeatLocation}
                                            </option>
                                        )

                                        )}
                                    </select>
                                    
                                </div>
                                <div className='col-sm-12 col-md-8 col-lg-6 mb-3 reserveToWrapper'>
                                    <label className="form-label me-4">
                                        Reserve to
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <div className="form-check form-check-inline"
                                    >
                                        {Array.isArray(reserveOption) ? (
                                            reserveOption.map(option => (
                                                <div className="form-check form-check-inline" key={option.id}>
                                                    <input 
                                                    disabled={!seatBlockingData.seatLocationId}
                                                    className="form-check-input" 
                                                    type="radio" 
                                                    name="reserve_option"
                                                    onChange={handleOptionChange}
                                                    id={option.id} 
                                                    value={option.id} 
                                                    />
                                                    <label 
                                                        className="form-check-label" 
                                                        htmlFor={option.id}>{option.type}</label>
                                                </div>
                                            ))
                                        ) : ("")
                                        
                                        }
                                    </div>
                                    <select 
                                    className="form-select"
                                    onChange={handleReserveToValue}
                                    disabled={!reserveTo.length || (seatBlockingData.reserveToId === 2 ||seatBlockingData.reserveToId === "")}
                                    > <option 
                                        value='default' 
                                        className='d-none' 
                                        selected={seatBlockingData.reserveToId === 2}>
                                        {seatBlockingData.reserveToId === 2 ? ('Visitor') : ('Select designation')}
                                    </option>
                                    
                                        {reserveTo.map((optionItem,index )=> (
                                            <option 
                                            key={index} 
                                            value={optionItem.option}
                                            >{optionItem.option}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className='col-12 hrWrapper'>
                            <hr />
                        </div>
                    </div>
                    <div>
                        {/* { (!seatBlockingData.seatLocationId) ?
                        (<div className='row mt-5 mb-5 text-center noSeatsWrapper'>
                            <div className='col'>
                                <p>To view the available seats , please select a seat location.</p>
                            </div>
                        </div>) 
                        : (<AvailableSeats selectedSeatLocation={selectedSeatLocation} props={props}/>)
                        } */}
                        
                    </div>
                    <AvailableSeats 
                    selectedSeatLocation={selectedSeatLocation} 
                    // props={props}
                    />
                    <div className='row submitBtn mt-5'>
                        <div className='col text-end'>
                            <button 
                            type='button' 
                            className='btn btn-inline'
                            onClick={submitRequest}
                            disabled={!allHaveValue}
                            >
                                Reserve
                            </button>
                        </div>
                    </div>

                </div>
            </div>
            <ModalReason props={props} modal={modal} setModal={setModal} />
        </MainWrapper>
    )
}

const mapStateToProps = (state, ownProps) => {
    return {
        seatBlockingData: state.admin_seatblocking.seatBlockingData,
        seatLocationList: state.seats.seatLocationList,
        activeOffice: state.shared.activeOffice,
        repeatType: state.admin_seatblocking.repeatType,
        repeatValue: state.admin_seatblocking.seatBlockingData.dates,
        selectedRepeat: state.admin_seatblocking.seatBlockingData.repeatTypeId,
        reserveOption: state.admin_seatblocking.reserveOption,
        reserveTo: state.admin_seatblocking.reserveTo,
        seatBookingData: state.admin_seats.seatBookingData,
        
        // seatType: state
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        MILESTONE_LIST: (data) => dispatch({
            type: "MILESTONE_LIST",
            payload: data
        }),
        SEAT_BLOCKING_DATA: (data) => dispatch({
            type: "SEAT_BLOCKING_DATA",
            payload: data
        }),
        SEAT_BLOCKING_REPEATTYPE: (data) => dispatch({
            type: "SEAT_BLOCKING_REPEATTYPE",
            payload: data
        }),
        SEAT_BLOCKING_RESERVETO: (data) => dispatch({
            type: "SEAT_BLOCKING_RESERVETO",
            payload: data
        }),
        SEAT_BLOCKING_REPEATVALUE: (data) => dispatch({
            type: "SEAT_BLOCKING_REPEATVALUE",
            payload: data
        }),
        SEAT_BOOKING_DATA: (data) => dispatch({
            type: "SEAT_BOOKING_DATA",
            payload: data
        }),
        _getSeatlocations: (data) => dispatch(
            _getSeatlocations(data)
        ),
        _getRepeatType: (data) => dispatch(
            _getRepeatType(data)
        ),     
        _getReserveOption: (data) => dispatch(
            _getReserveOption(data)
        ),   
        _getReserveTo: (data) => dispatch(
            _getReserveTo(data)
        ),
        _saveBlocking: (data) => dispatch(
            _saveBlocking(data)
        ),
        
    }
}

const MainWrapper = Styled.div`
    margin-top: 10rem;
    margin-bottom: 5rem;
    background-image: url(${Squares});
    background-position: right bottom;
    background-repeat: no-repeat;

    .label_monday {
        background: #F2F2F2;
        font-size: 14px;
        margin-right: 5px;
        color: #000;
        position: relative;
        padding: 9px;
        
    }

    .SquareImg{
        position: absolute;
        z-index: -1;
    }
    .formWrapper{
        background: ${Colors.white};
        border-radius: 5px;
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
            .label__checkbox {

            }

            .badgeWrapper{
                .checkIcon{
                    background: ${Colors.grenadier};
                    color: ${Colors.white};
                    position: absolute;
                    left: 0;
                    padding: 2px;
                    top: 0;
                }


                .badge{
                    background: #F2F2F2;
                    font-size: 14px;
                    margin-right: 5px;
                    color: ${Colors.black};
                    position: relative;
                    padding-top: 8px;
                    padding-bottom: 8px;
                    &.disabled{
                        background-color: ${Colors.porcelain};
                        color: ${Colors.black};
                    }

                    &.selected{
                        border: 1px solid ${Colors.grenadier};
                        color: ${Colors.black};
                        padding-left: 20px;

                            &:hover{
                            cursor: pointer;
                        }
                    }
                    &.active{
                        border: 1px solid ${Colors.cottonSeed};
                        color: ${Colors.black};
                        &:hover{
                            cursor: pointer;
                        }
                    }
                }
            }




            .checkbox {
                &__container {
                    position: relative;
                    display: flex;
                    gap: 5px;
                }

                &__icon {
                    background: ${Colors.grenadier};
                    color: ${Colors.white};
                    position: absolute;
                    left: 0;
                    padding: 2px;
                    top: 0;
                    height: 13px;
                    width: 13px;
                    display:none;
                }


                &__label {
                    font-size: 16px;
                    text-align: left;
                    font-family: Arial;
                    letter-spacing: 0px;
                    border: 1px solid #BDBDBD;
                    border-radius: 7px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    padding: 3.5px 12px;
                    position: relative;
                }

                &__active {
                    padding: 3.5px 12px 3.5px 20px;
                    border: 1px solid #D04A02;
                    
                    .checkbox__icon {
                        display: block;
                    }
                }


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

            .custom {
                display: flex;
                gap: 30px;

                &__selected-text {
                    font-weight: 700;
                    margin-bottom: 10px;
                    
                }

                &__selected-item-wrap {
                    display: flex;
                    flex-wrap:  wrap ;
                }

                &__selected-item {
                    border: 1px solid #EEEEEE;
                    border-radius: 17px;
                    padding: 8px 10px;
                    background: #EEEEEE;
                    margin: 0 12px 12px 0;

                }

                .a-calendar {
                    height: 330px;
                    width: 390px;
                }

                .react-calendar {
                    height: 330px;
                    width: 390px;
                    padding: 24px 46px;
                }

                .r-c-tile {
                    font-size: 16px;
                    font-weight: normal;
                }

                .r-c-single-weekday {
                    font-size: 16px;
                    font-weight: bold;
                }

                .a-center-button {
                    font-size: 18px;
                    font-weight: bold;
                }

                .r-c-nav-prev-button,
                .r-c-nav-next-button {
                    color: #D04A02;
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
            .repeatWrapper{
                .repeatInput{
                    height: 45px;
                    border-radius: 4px;
                    border: 1px solid #BDBDBD;
                    opacity: .8;
                }
            }
            .reserveToWrapper{
                .form-check-label{
                    font-weight: normal;
                }
                .form-check-input{
                    box-shadow: none;
                }
                .form-check-input:checked {
                    background-color: ${Colors.grenadier};
                    border-color: ${Colors.grenadier};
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

    .form-select:disabled {
        cursor: default !important;
        background-color: #F2F2F2 !important;
        opacity: .8;
    }

    .a-calendar {

        .react-calendar {
            width: 370px;
            height: 332px;
            padding: 30px;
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
`



export default connect(mapStateToProps, mapDispatchToProps)(Form)
