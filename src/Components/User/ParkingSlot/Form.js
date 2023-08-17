import React from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import Milestone from "./../../Shared/Milestone";
import AvailableSeats from "./AvailableSeats";
import { CalendarPicker } from 'appkit-react-datepicker';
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

    const timeHandler = () => {
        return (
            <div className="btn-group dateGroupWrapper" role="group">

                <div className="btn-group hourBtn" role="group">
                    <button type="button" className="btn dropdown-toggle" data-bs-toggle="dropdown">
                        00
                    </button>
                    <ul className="dropdown-menu">
                        {hourListHandler()}
                    </ul>
                </div>

                {dotSeparator()}

                <div className="btn-group minuteBtn" role="group">
                    <button type="button" className="btn dropdown-toggle" data-bs-toggle="dropdown">
                        00
                    </button>
                    <ul className="dropdown-menu">
                        <li>
                            <a className="dropdown-item" href="test.html">
                                00
                            </a>
                        </li>
                        <li>
                            <a className="dropdown-item" href="test.html">
                                30
                            </a>
                        </li>
                    </ul>
                </div>

                {dotSeparator()}

                <div className="btn-group meridianBtn" role="group">
                    <button type="button" className="btn dropdown-toggle" data-bs-toggle="dropdown">
                        00
                    </button>
                    <ul className="dropdown-menu">
                        <li>
                            <a className="dropdown-item" href="test.html">
                                AM
                            </a>
                        </li>
                        <li>
                            <a className="dropdown-item" href="test.html">
                                PM
                            </a>
                        </li>
                    </ul>
                </div>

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
                            <h4>Book a parking slot</h4>
                            <p>Fill out the required data to be able to proceed with the reservation.</p>
                        </div>
                    </div>

                    <div className='row formContent mt-4'>
                        <div className='col-9'>
                            <div className='row'>
                                <div className='col-sm-12 col-md-4 col-lg-4 mb-3 datePickerWrapper'>
                                    <label className="form-label">
                                        Date
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <CalendarPicker format="mm/dd/yyyy" placeholder="MM/DD/YYYY" editable />
                                    {/* <small className='text-danger'>Date error</small> */}
                                </div>
                                <div className='col-sm-12 col-md-4 col-lg-4 mb-3 timepickerWrapper'>
                                    <label className="form-label">
                                        Start time
                                        <span className='asterisk'>*</span>
                                    </label>
                                    {timeHandler()}
                                </div>
                                <div className='col-sm-12 col-md-4 col-lg-4 mb-3 timepickerWrapper'>
                                    <label className="form-label">
                                        End time
                                        <span className='asterisk'>*</span>
                                    </label>
                                    {timeHandler()}
                                </div>
                            </div>

                        </div>

                        <div className='col-12 hrWrapper'>
                            <hr />
                        </div>

                        <div className='col-9'>
                            <div className='row seatWrapper'>

                                <div className='col-sm-12 col-md-4 col-lg-4 mb-3'>
                                    <label className="form-label">
                                        Parking location
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <select className="form-select" >
                                        <option value>29th Floor Segment 1</option>
                                        <option value="1">One</option>
                                        <option value="2">Two</option>
                                        <option value="3">Three</option>
                                    </select>
                                </div>

                                <div className='col-sm-12 col-md-4 col-lg-4 mb-3'>
                                    <label className="form-label">
                                        Parking slot
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <select className="form-select">
                                        <option value="1">MDADJHD83217</option>
                                        <option value="1">MDADJHD83217</option>
                                        <option value="1">MDADJHD83217</option>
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
            .timepickerWrapper{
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

export default Form