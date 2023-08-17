import React from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import Milestone from "./../../Shared/Milestone";
import AvailableSeats from "./AvailableSeats";
import { CalendarPicker } from 'appkit-react-datepicker';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Squares from "./../../../Utilities/Images/Homepage/Squares.svg";

const Form = () => {

    const hourListHandler = () => {
        return (
            Array.from(Array(12), (e, i) => {
                i = i + 1;
                return (
                    <li key={i}>
                        <a className="dropdown-item" href="test.html">
                            {(i < 10) ? `0${i}` : i}
                        </a>
                    </li>
                )
            })
        )
    }

    const dotSeparator = () => {
        return (
            <div className="btn-group colonBtnWrapper" role="group">
                <button className='btn'>
                    :
                </button>
            </div>
        )
    }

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
                                Fill out the required data to be able to proceed with the booking, all seats on the
                                selected area are displayed including their status of reservation. <br />
                                Note that blocking a reserved seat will remove the reservation of other users.
                            </p>
                        </div>
                    </div>

                    <div className='row formContent mt-4'>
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
                                <div className='col-sm-12 col-md-4 col-lg-4 mb-3 repeatWrapper'>
                                    <label className="form-label">
                                        Repeat
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <select className="form-select repeatInput">
                                        <option value>Daily</option>
                                        <option value="1">One</option>
                                        <option value="2">Two</option>
                                        <option value="3">Three</option>
                                    </select>
                                </div>
                            </div>

                        </div>

                        <div className='col-12 mb-3'>
                            <label className="form-label">
                                Daily
                            </label>
                            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Adipisci maiores facilis est, maxime officia consectetur itaque nihil earum minima.</p>
                            <div className='badgeWrapper'>
                                <span className="badge disabled">Monday</span>
                                <span className="badge disabled">Tuesday</span>
                                <span className="badge disabled">Wendsday</span>
                                <span className="badge disabled">Thursday</span>
                                <span className="badge disabled">Friday</span>
                                <span className="badge selected">
                                    <FontAwesomeIcon icon='check' className='checkIcon' />
                                    Saturday
                                </span>
                                <span className="badge active">Sunday</span>
                            </div>
                        </div>

                        <div className='col-12 hrWrapper'>
                            <hr />
                        </div>

                        <div className='col-9'>
                            <div className='row seatWrapper'>
                                <div className='col-sm-12 col-md-4 col-lg-4 mb-3'>
                                    <label className="form-label">
                                        Seat location
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <select className="form-select" >
                                        <option value>29th Floor Segment 1</option>
                                        <option value="1">One</option>
                                        <option value="2">Two</option>
                                        <option value="3">Three</option>
                                    </select>
                                </div>
                                <div className='col-sm-12 col-md-8 col-lg-8 mb-3 reserveToWrapper'>
                                    <label className="form-label me-4">
                                        Reserve to
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <div className="form-check form-check-inline">
                                        <input className="form-check-input" type="radio" id="inlineRadio1" value="option1" />
                                        <label className="form-check-label" htmlFor="inlineRadio1">Group</label>
                                    </div>
                                    <div className="form-check form-check-inline">
                                        <input className="form-check-input" type="radio" id="inlineRadio1" value="option1" />
                                        <label className="form-check-label" htmlFor="inlineRadio1">Line of service</label>
                                    </div>
                                    <div className="form-check form-check-inline">
                                        <input className="form-check-input" type="radio" id="inlineRadio1" value="option1" />
                                        <label className="form-check-label" htmlFor="inlineRadio1">Visitor</label>
                                    </div>
                                    <select className="form-select" >
                                        <option value>Digital Solutions Development</option>
                                        <option value="1">One</option>
                                        <option value="2">Two</option>
                                        <option value="3">Three</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className='col-12 hrWrapper'>
                            <hr />
                        </div>

                    </div>

                    <AvailableSeats />

                    {/* <div className='row mt-5 mb-5 text-center noSeatsWrapper'>
                <div className='col'>
                    <p>To view available seats , please selact a location.</p>
                </div>
            </div> */}

                    <div className='row submitBtn mt-5'>
                        <div className='col text-end'>
                            <button type='button' className='btn btn-inline'>
                                Submit request
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </MainWrapper>
    )
}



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
            .badgeWrapper{
                .badge{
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
                        .checkIcon{
                            background: ${Colors.grenadier};
                            color: ${Colors.white};
                            position: absolute;
                            left: 0;
                            padding: 2px;
                            top: 0;
                        }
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
`


export default Form