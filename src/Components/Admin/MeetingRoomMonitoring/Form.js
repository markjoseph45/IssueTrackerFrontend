import React, { useState} from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
// import AvailableSeats from "./AvailableSeats";
import { CalendarPicker } from 'appkit-react-datepicker';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Squares from "./../../../Utilities/Images/Homepage/Squares.svg";


const Form = () => {

    const [monitoringType, setMonitoringType] = useState('')

    const handleRadioClick = (e) => {
        const selectedValue = e.target.value;
        setMonitoringType(selectedValue)
        // console.log(monitoringType)
        
    }


    return (
        <MainWrapper className='container-fluid'>
            <img src={Squares} alt="" className='SquareImg' />
            <div className='container'>
                <div className='formWrapper'>

                    <div className='row formHeader'>
                            <div className='col mt-5'>
                                <h4>Meeting room monitoring</h4>
                                <p>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem, a. Dolorem voluptatibus blanditiis voluptates laudantium.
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
                                <div className='form-check-input-wrap  form-check-input-wrap--mr'>
                                    <input 
                                        className="form-check-input" 
                                        type="radio" 
                                        name="monitoring_type" 
                                        value="meetingRoom_booking" 
                                        id="meetingRoom_booking"
                                        onChange={handleRadioClick}/>
                                    <label className='form-check-label' htmlFor="meetingRoom_booking">Meeting room booking</label>
                                </div>
                                <div className='form-check-input-wrap '>
                                    <input 
                                            className="form-check-input" 
                                            type="radio" 
                                            name="monitoring_type" 
                                            value="booking_cancellation" 
                                            id="booking_cancellation"
                                            onChange={handleRadioClick} />
                                        <label className='form-check-label' htmlFor="booking_cancellation">Booking cancellation</label>  
                                </div>
                            </div>
                        </div>

                        {monitoringType === 'booking_cancellation' ? (<div className='mb-5'>
                            <label className="form-label">
                                Search date by
                                <span className='asterisk'>*</span>
                            </label>

                            <div className='form-check-input-container'>  
                                <div className='form-check-input-wrap '>
                                    <input 
                                        className="form-check-input" 
                                        type="radio" 
                                        name="search_date" 
                                        value="cancellation_date" 
                                        id="cancellation_date"
                                        // onChange={''}
                                    />
                                    <label className='form-check-label' htmlFor="cancellation_date">Cancellation date</label>
                                </div>
                                <div className='form-check-input-wrap '>
                                    <input 
                                        className="form-check-input" 
                                        type="radio" 
                                        name="search_date" 
                                        value="booking_date" 
                                        id="booking_date"
                                        // onChange={} 
                                    />
                                        <label className='form-check-label' htmlFor="booking_date">Booking date</label>  
                                </div>
                            </div>
                        </div>) : null}
                        

                        <div className='col-9 mb-3'>
                            <div className='row'>
                                <div className='col-sm-12 col-md-4 col-lg-4 mb-3 datePickerWrapper'>
                                    <label className="form-label">
                                        Start Date
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <CalendarPicker format="mm/dd/yyyy" placeholder="MM/DD/YYYY" editable />
                                    {/* <small className='text-danger'>Date error</small> */}
                                </div>
                                <div className='col-sm-12 col-md-4 col-lg-4 mb-3 datePickerWrapper'>
                                    <label className="form-label">
                                        End Date
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <CalendarPicker format="mm/dd/yyyy" placeholder="MM/DD/YYYY" editable />
                                </div>
                                <div className='col-sm-12 col-md-4 col-lg-4 mb-3 meetingRoomSelectWrapper'>
                                    <label className="form-label">
                                        Meeting room location
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <select className="form-select meetingRoomSelect">
                                        <option defaultValue=''  >Select meeting room</option>
                                        <option value="1">meeting room 1</option>
                                        <option value="2">meeting room 2</option>
                                        <option value="3">meeting room 3</option>
                                    </select>
                                </div>
                            </div>
                            <div className='search_wrap'>
                                <button className='btn'>
                                    Search
                                </button>
                            </div>
                            
                        </div>   

                        <div className='table_container'>
                            <div className='table-responsive'>
                                <table className='table'>
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Employee name</th>
                                            <th>Office location</th>
                                            <th>Meeting room</th>
                                            <th>Meeting type</th>
                                            <th>Meeting participants</th>
                                            <th>Time in</th>
                                            <th>Time out</th>
                                        </tr>                                        
                                    </thead>
                                    <tbody>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className='no_required_data'>
                            <p>To view the reservations or cancellations by staff, kindly input the required data.</p>
                        </div>

                    </div>
                </div>
            </div>

        </MainWrapper>
    )
}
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
        border-radius: 24px;
        border: 1px solid ${Colors.gainsboroSolid};
        padding: 4rem;
        .formHeader{
            h4{
                font-size: 26px;
                font-weight: 600;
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
                    margin-right: 64px;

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
            .meetingRoomSelectWrapper{
                .meetingRoomSelect {
                    height: 45px;
                    border-radius: 4px;
                    &:focus{
                        outline: none !important;
                        box-shadow: none;
                    }
                }
            }
            .search_wrap {
                margin-top: 34px;

                button{
                    width: 111px;
                    height: 49px;
                    background: ${Colors.grenadier};
                    color: ${Colors.white};
                    border-radius: 4px;
                    opacity: 0.5;
                }
            }
            .table_container {
                margin-top: 54px;

                thead {
                    background: #F3F3F3;
                    border: none;
                    font-weight: bold;
                    color: #464646;
                    letter-spacing: 0;
                    text-align: left;
                    
                    align-items:center;
                }

                tr {
                    display: flex;
                    justify-content: space-around;
                    height: 60px;
                    align-items: center;
                }

                th {
                    background: #F3F3F3;
                    border: none;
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

    }

`

export default Form