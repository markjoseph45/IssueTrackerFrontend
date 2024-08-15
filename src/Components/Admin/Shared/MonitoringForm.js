import React, { useState, useEffect} from 'react'
import { CalendarPicker } from 'appkit-react-datepicker';
import moment from "moment";
import Styled from 'styled-components'
import { connect } from 'react-redux';
import Colors from "./../../../Utilities/Styles/Colors";


const MonitoringForm = ({props, monitoringTitle, errors }) => {
    const { monitoringData, activeOffice, seatLocationList,  } = props
    const [monitoringType, setMonitoringType] = useState('1')
    const [searchDate, setSearchDate] = useState('')
    const [startDateVal, setStartDateVal] = useState(monitoringData.start_date)

    const handleMonitoringType = (e) => {
        const selectedValue = e.target.value;
        setMonitoringType(selectedValue)
        props.MONITORING_DATA({
            ...monitoringData,
            monitoring_type: selectedValue
        })
    }

    const handleSearchDate = (e) => {
        const selectedValue = e.target.value;
        setSearchDate(selectedValue)
        props.MONITORING_DATA({
            ...monitoringData,
            search_date_by: selectedValue
        })
    }

    const dateHandler = (e, datePick) => {
        var date = new Date(e);
        var reqDate = moment(date).format('YYYY-MM-DD');

        if(datePick === 'endDate') {
            props.MONITORING_DATA({
                ...monitoringData,
                end_date: reqDate
            })
        } else if (datePick === 'startDate'){
            props.MONITORING_DATA({
                ...monitoringData,
                start_date: reqDate,
            })
        }  else {
            props.MONITORING_DATA({
                ...monitoringData,
            })
        }
        
    }

    const handleChangeSeatLoc = (e) => {
        let seatLocId = (e.target.value)

        if(monitoringTitle === "Seat") {
            props.MONITORING_DATA({
                ...monitoringData,
                seat_location_id: seatLocId
            })
        }else if (monitoringTitle === "Meeting room") {
            props.MONITORING_DATA({
                ...monitoringData,
                meetingRoomID: seatLocId
            })
        } else {
            props.MONITORING_DATA({
                ...monitoringData,
                parking_id: seatLocId
            })
        }

    }

    const handleCurrentMonitoring = () => {
        switch (monitoringTitle) {
            case 'Seat':
                return ( 
                <div className='col-sm-12   mb-3 seatLocationSelectWrapper'>
                    <label className="form-label">
                    Seat location
                        <span className='asterisk'>*</span>
                    </label>
                    <select 
                    className="form-select seatLocationSelect"
                    onChange={handleChangeSeatLoc}
                    defaultValue={'all'}
                    disabled={!monitoringData.end_date}
                    >
                        <option 
                            key={'all'} 
                            value='all' 
                            // className='d-none'
                            >All seats
                        </option>
                                {seatLocationList.map(option => (
                                    <option key={option.seatLocationID} value={option.seatLocationID}>
                                        {option.SeatLocation}
                                    </option>
                                )

                                )}
                    </select>
                </div>
                )
                
            case 'Meeting room':
                return (
                <div className='col-sm-12   mb-3 seatLocationSelectWrapper'>
                    <label className="form-label">
                    Meeting room location
                        <span className='asterisk'>*</span>
                    </label>
                    <select 
                        className="form-select seatLocationSelect"
                        onChange={handleChangeSeatLoc}
                        defaultValue={'all'}
                        disabled={!monitoringData.end_date}
                    >
                        <option 
                        key={'all'} 
                        value='all' 
                        // className='d-none'
                        >All meeting rooms</option>
                                {seatLocationList.map(option => (
                                    <option key={option.meetingRoomID} value={option.meetingRoomID}>
                                        {option.description}
                                    </option>
                                )

                                )}
                    </select>
                </div>
                )
                
            case 'Parking':
                return (
                    <div className='col-sm-12   mb-3 seatLocationSelectWrapper'>
                    <label className="form-label">
                    Parking slot
                        <span className='asterisk'>*</span>
                    </label>
                    <select 
                    className="form-select seatLocationSelect"
                    onChange={handleChangeSeatLoc}
                    defaultValue={'all'}
                    disabled={!monitoringData.end_date}
                    >
                        <option 
                        key={'all'} 
                        value='all' 
                        // className='d-none'
                        >All parking slots</option>
                                {seatLocationList.map(option => (
                                    <option key={option.parking_id} value={option.parking_id}>
                                        {option.code}
                                    </option>
                                )

                                )}
                    </select>
                </div>
                )
                
            default:
                
        }
    }

    

    const formChangeHandler = () => {
        setStartDateVal('')
        // props.MONITORING_DATA({
        //     ...monitoringData,
        //     start_date: '',
        // })
    }


    return (
        <MainWrapper >
            <div className='row formHeader'>
                    <div className='col mt-5'>
                        <h4>{monitoringTitle} monitoring</h4>
                        <p>
                        This report generates the {monitoringTitle.toLowerCase()} reservations and cancellations made by the employees.
                        </p>
                    </div>
            </div>
            <div className='formContent mt-4'>
                <div className='mb-5'>
                    <label className="form-label">
                        Monitoring type
                        <span className='asterisk'>*</span>
                    </label>
                    <div className='form-check-input-container'>  
                        <div className='form-check-input-wrap '>
                            <input 
                                disabled={!Object.keys(activeOffice).length}
                                defaultChecked
                                className="form-check-input" 
                                type="radio" 
                                name="monitoring_type" 
                                value="1" 
                                id="seat_booking"
                                onChange={handleMonitoringType}/>
                            <label 
                                className='form-check-label' 
                                htmlFor="seat_booking"
                            >{monitoringTitle} booking</label>
                        </div>
                        <div className='form-check-input-wrap '>
                            <input  
                                disabled={!Object.keys(activeOffice).length}
                                    className="form-check-input" 
                                    type="radio" 
                                    name="monitoring_type" 
                                    value="2" 
                                    id="booking_cancellation"
                                    onChange={handleMonitoringType} />
                                <label 
                                    className='form-check-label' 
                                    htmlFor="booking_cancellation"
                                >Booking cancellation</label>  
                        </div>
                    </div>
                </div>
                {monitoringType === '2' ? (<div className='mb-5'>
                    <label className="form-label">
                        Search date by
                        <span className='asterisk'>*</span>
                    </label>

                    <div className='form-check-input-container'>  
                        <div className='form-check-input-wrap form-check-input-wrap--mr'>
                            <input 
                                defaultChecked
                                className="form-check-input" 
                                type="radio" 
                                name="search_date" 
                                value="1" 
                                id="cancellation_date"
                                onChange={handleSearchDate}
                            />
                            <label className='form-check-label' htmlFor="cancellation_date">Cancellation date</label>
                        </div>
                        <div className='form-check-input-wrap '>
                            <input 
                                className="form-check-input" 
                                type="radio" 
                                name="search_date" 
                                value="2" 
                                id="booking_date"
                                onChange={handleSearchDate} 
                            />
                                <label className='form-check-label' htmlFor="booking_date">Booking date</label>  
                        </div>
                    </div>
                </div>) : null}
                <div className=' mb-3'>
                    <div className='row'>
                        <div className='col-sm-12   mb-3 datePickerWrapper'>
                            <label className="form-label" onClick={formChangeHandler}>
                                Start Date
                                <span className='asterisk'>*</span>
                            </label>
                            <CalendarPicker 
                                disabled={!Object.keys(activeOffice).length}
                                format="mm/dd/yyyy" 
                                placeholder="MM/DD/YYYY" 
                                editable 
                                onChange={(e) => dateHandler(e, 'startDate')}
                                value={startDateVal}
                            />
                            {/* <small className='text-danger'>Date error</small> */}
                            <small className='text-danger'>{('start_date' in errors) ? errors.start_date[0] : null}</small>
                        </div>
                        <div className='col-sm-12   mb-3 datePickerWrapper'>
                            <label className="form-label">
                                End Date
                                <span className='asterisk'>*</span>
                            </label>
                            <CalendarPicker 
                                disabled={!monitoringData.start_date}
                                onChange={(e) => dateHandler(e, 'endDate')}
                                format="mm/dd/yyyy" 
                                placeholder="MM/DD/YYYY" 
                                editable 
                            />
                            <small className='text-danger'>{('end_date' in errors) ? errors.end_date[0] : null}</small>
                        </div>
                        {handleCurrentMonitoring()}

                    </div>
                </div> 

            </div>
        </MainWrapper>
    )
}

const mapStateToProps = (state, ownProps) => {
    return {
        activeOffice: state.shared.activeOffice,
        monitoringData: state.admin_monitoring.monitoringData,
        seatLocationList: state.seats.seatLocationList,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        // MONITORING_DATA: (data) => dispatch({
        //     type: "MONITORING_DATA",
        //     payload: data
        // }),

    }
}

const MainWrapper = Styled.div`
.datePickerWrapper{
    .a-calendar{
        .react-date-picker{
            .a-date-picker-header{
                &.disabled input{
                    cursor: not-allowed; !important;
                    background-color: #F2F2F2 !important;
                }
            }
        }
    }
}

.form-select:disabled {
    cursor: not-allowed; !important;
    background-color: #F2F2F2 !important;
    opacity: .8;
    border: 1px solid #BDBDBD;
}

`

export default connect(mapStateToProps, mapDispatchToProps)(MonitoringForm)


