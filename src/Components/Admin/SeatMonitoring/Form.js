import React, { useState, useEffect} from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import { CalendarPicker } from 'appkit-react-datepicker';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Squares from "./../../../Utilities/Images/Homepage/Squares.svg";
import MonitoringForm from "../Shared/MonitoringForm"
import { connect } from 'react-redux';
import {_getSeatLocation, _getMonitoring} from "../../../Store/Actions/Admin/MonitoringAction"
import moment from "moment";
import DownloadExcel from "../Shared/DownloadExcel"

const monitoringDataInit = {
    monitoring_type: '1',
    search_date_by: '1',
    start_date: '',
    end_date: '',
    seat_location_id: 'all',
    office_id: ''
}

const Form = (props) => {
    const {activeOffice, seatLocationList, monitoringData, monitoringTableData } = props;
    const [noData, setNoData] = useState(false)
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)


    useEffect(() => {
        props.MONITORING_DATA(monitoringDataInit)
    }, [])

    useEffect(() => {
        if(Object.keys(activeOffice).length) {
            props.MONITORING_DATA({
                ...monitoringData,
                office_id: activeOffice.office_id
            })
            props._getSeatLocation(activeOffice.office_id)
        }
    }, [activeOffice])

    function allPropertiesHaveValue(obj) {
        for (const key in obj) {
            if (obj.hasOwnProperty(key)) {
                if (Array.isArray(obj[key]) && obj[key].length === 0 ) {
                    return false
                }
                if (obj[key] === '') {
                    return false; // If any property has default value, return false
                }
            }
        }
        return true; // If all properties have values, return true
    }

    const allHaveValue = allPropertiesHaveValue(monitoringData);

    const submitRequest = () => {
        setLoading(true);
        props._getMonitoring(monitoringData)
        .then(res => {
            setLoading(false);
            if (res.data.passed) {
                setErrors([])
                    if (res.data.seats.length === 0) {
                        return setNoData(true)
                    } else {
                        return res
                    }
            } else if (!res.data.passed) {
                setErrors(res.data.errors)
            } else {
                setErrors([])
            }
            
        })
    }

    const handleTime = (e) => {
        return moment(e).format('hh:mm A')
        // const time = e
        // const time12 = moment(time, 'HH:mm:ss.SSSSSS').format('hh:mm A')
        // return time12
    }

    const handleDate = (e) => {
        return moment(e).format('YYYY-MM-DD');
        // 2024-04-11 13:56:05.860
        // const date = e
        // const date12 = moment(date, 'YYYY-MM-DD HH:mm:ss.SSS').format('YYYY-MM-DD')
        // return date12
    }

    const handleDateTime = (e) => {
        const date = e
        const date12 = moment(date, 'YYYY-MM-DD HH:mm:ss.SSS').format('hh:mm A')
        return date12
    }

    return (
        <MainWrapper className='container-fluid'>
            <img src={Squares} alt="" className='SquareImg' />
            <div className='container'>
                <div className='formWrapper'>
                    <MonitoringForm props={props} monitoringTitle={'Seat'} errors={errors}/>
                    <div className='search_wrap'>
                        <button 
                            type='button'
                            className='btn search__btn'
                            
                            onClick={submitRequest}
                            disabled={!allHaveValue || loading}
                        >
                            
                            {(loading) ?
                                <React.Fragment>
                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                    Searching...
                                </React.Fragment>
                                :
                                'Search'
                            }

                        </button>
                        <DownloadExcel allHaveVal={allHaveValue} title={'Reservation Management System_Seat Monitoring'} props={props}/>
                    </div>
                    <div className='table_container'>
                        <div className='table-responsive'>
                            <table className='table' id='table__data'>
                                {(monitoringData.monitoring_type === '1' ) ? 
                                (<>
                                    <thead>
                                        <tr>
                                            <th className='text-center'>Date</th>
                                            <th>Employee name</th>
                                            <th className='text-center'>Office location</th>
                                            <th className='text-center'>Seat code</th>
                                            <th>Seat location</th>
                                            <th className='text-center'>Mark as present time</th>
                                            <th className='text-center'>Log out time</th>
                                            <th className='text-center'>Time in</th>
                                            <th className='text-center'>Time out</th>
                                        </tr>                                        
                                    </thead>
                                    <tbody>
                                    {(monitoringTableData.length) ? (
                                        monitoringTableData.map((data, index) => (
                                            <tr key={index}>
                                                <td className='text-center'>{data.booking_date}</td>
                                                <td>{data.employee_name}</td>
                                                <td className='text-center'>{data.office_location}</td>
                                                <td className='text-center'>{data.seat_code}</td>
                                                <td>{data.seat_location}</td>
                                                <td className='text-center'>{(data.marked_present_date) ? 
                                                (handleDateTime(data.marked_present_date)) : null}</td>
                                                <td className='text-center'>{(data.leaving_date) ? 
                                                (handleDateTime(data.leaving_date)) : null}</td>
                                                <td className='text-center'>{handleTime(data.start_time)}</td>
                                                <td className='text-center'>{handleTime(data.end_time)}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr></tr>
                                    )
                                    }
                                    </tbody>
                                </>) : (<>
                                    <thead>
                                        <tr>
                                            <th className='text-center'>Cancellation date</th>
                                            <th>Employee name</th>
                                            <th className='text-center'>Office location</th>
                                            <th className='text-center'>Seat code</th>
                                            <th>Reason for cancellation</th>
                                            <th className='text-center'>Booking date</th>
                                            <th className='text-center'>Time in</th>
                                            <th className='text-center'>Time out</th>
                                        </tr>                                        
                                    </thead>
                                    <tbody>
                                    {(monitoringTableData.length) ? (
                                        monitoringTableData.map((data, index) => (
                                            <tr key={index}>
                                                <td className='text-center'>{handleDate(data.cancel_date)}</td>
                                                <td>{data.employee_name}</td>
                                                <td className='text-center'>{data.office_location}</td>
                                                <td className='text-center'>{data.seat_code}</td>
                                                <td>{data.cancel_reason}</td>
                                                <td className='text-center'>{data.booking_date}</td>
                                                <td className='text-center'>{handleTime(data.start_time)}</td>
                                                <td className='text-center'>{handleTime(data.end_time)}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr></tr>
                                    )
                                    }
                                    </tbody>
                                </>)}

                            </table>
                        </div>
                    </div>

                    {(monitoringTableData.length) ? (
                        null
                    ) : ((noData) ? (<div className='no_required_data'>No matching record found.</div>) : 
                    (<div className='no_required_data'>
                        <p>To view the reservations or cancellations by staff, kindly input the required data.</p>
                    </div>
                    ))
                    }
                    
                </div>
            </div>

        </MainWrapper>
    )
}

const mapStateToProps = (state, ownProps) => {
    return {
        seatLocationList: state.seats.seatLocationList,
        activeOffice: state.shared.activeOffice,
        monitoringData: state.admin_monitoring.monitoringData,
        monitoringTableData: state.admin_monitoring.monitoringTableData,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        ACTIVE_MENU: (data) => dispatch({
            type: "ACTIVE_MENU",
            payload: data
        }),
        MONITORING_DATA: (data) => dispatch({
            type: "MONITORING_DATA",
            payload: data
        }),
        MONITORING_TABLE_DATA: (data) => dispatch({
            type: "MONITORING_TABLE_DATA",
            payload: data
        }),
        _getSeatLocation: (data) => dispatch(
            _getSeatLocation(data)
        ),
        _getMonitoring: (data) => dispatch(
            _getMonitoring(data)
        ),

        
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Form)

const MainWrapper = Styled.div`
    margin: 10rem 0;
    background-image: url(${Squares});
    background-position: right bottom;
    background-repeat: no-repeat;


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

        .search_wrap {
            margin-top: 50px;
            margin-bottom: 61px;

            .search__btn{
                /* width: 111px; */
                padding-left: 30px;
                padding-right: 30px;
                height: 49px;
                background: ${Colors.grenadier};
                color: ${Colors.white};
                border-radius: 4px;
                
            }

            .download__btn{
                background: #fff;
                color: ${Colors.black};
                width: 131px;
                height: 49px;
                padding: 0 30px;
                border-radius: 4px;
                margin-left: 14px;
                border: 1px solid ${Colors.black};
            }
        }

        .formContent {
            label{
                font-weight: 600;
            }

            .form-check-input-container {
                display: flex;

            }

            .form-check-input-wrap {
                display: flex;
                margin-right: 100px;
                align-items: center;

                &--mr {
                    margin-right: 74px
                }

            }
            .form-check-label{
                font-weight: normal;
            }
            .form-check-input{
                box-shadow: none;
                width: 18px;
                height: 18px;
                margin-right: 14px;
                margin-top: 0;
            }
            .form-check-input:checked {
                background-color: ${Colors.grenadier};
                border-color: ${Colors.grenadier};
            }

            .asterisk{
                color: ${Colors.grenadier};
            }
            .datePickerWrapper{
                width: 360px;
                .a-calendar{
                    height: 50px;
                    .react-date-picker{
                        width: 100%;
                        height: 50px;
                        .a-date-picker-header{
                            width: 100%;
                            height: 50px;
                            .a-date-picker-header-date-input{
                                &.open{
                                    box-shadow: none;
                                }
                            }
                        }
                        .a-date-picker-header-date-input{
                            height: 50px;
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

            .seatLocationSelectWrapper{
                width: 360px;
                .seatLocationSelect {
                    height: 50px;
                    border-radius: 4px;
                    &:focus{
                        outline: none !important;
                        box-shadow: none;
                    }
                }
            }
        }



        .table_container {

            table {
                width: 100%;
                overflow: auto;
            }

            thead {
                background: #F3F3F3;
                border: none;
                font-weight: bold;
                color: #464646;
            }

            th {
                text-wrap: nowrap;
                background: #F3F3F3;
                border: none;
                max-width: 260px;
            }

            td {
                max-width: 260px;
                vertical-align: middle;
            }
        }

        .no_required_data {
            margin-top:60px;
            height: 20px;
            letter-spacing: 0px;
            color: #464646;
            opacity: 1;
            text-align: center;
            font-weight: bold;
        }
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
