import React, { useState, useEffect } from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import Milestone from "./../../Shared/Milestone";
import AvailableSeats from "./AvailableSeats";
import Squares from "./../../../Utilities/Images/Homepage/Squares.svg";
import { connect } from 'react-redux';
import FormDate from "./../../Shared/FormDate";
import Select from "./../../Shared/Select";
import auth from "./../../../Utilities/Shared/Auth";
const guid = (auth) ? auth.GUID : '';
const email = (auth) ? auth.CloudEmail : '';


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
    reqEmail: email,
    reqGUID: guid,
    reqOffice: '',
    reqDate: '',
    reqTimeIn: '',
    reqTimeOut: '',
    reqSeatLocation: '',
    seatID: ''
};

const Form = (props) => {


    const { seatBookingData, activeOffice, seatLocationList } = props;

    const [errors, setErrors] = useState({});


    // Start useEffect

    useEffect(() => {
        props.MILESTONE_LIST(mileStone)
        props.SEAT_BOOKING_DATA(seatDataInit);
    }, [])

    // End useEffect

  return (
    <MainWrapper className='container-fluid'>

        <img src={Squares} alt="" className='SquareImg' />
        <div className='container'>
            <div className='formWrapper'>

                <Milestone />

                <div className='row formHeader'>
                    <div className='col mt-5'>
                        <h4>Admin utilities - Admin Seat Booking</h4>
                        <p>
                            Fill out the required data to be able to proceed with the booking, all seats on the
                            selected area are displayed including their status of reservation. <br />
                            Note that you can only book multiple seats on a specific day only.
                        </p>
                    </div>
                </div>

                <div className='row formContent mt-4'>
                    <div className='col-9'>
                        
                        <FormDate seats={seatBookingData} type={'admin'} errors={errors} />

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
                                  <Select seats={seatBookingData} type={'admin'} errors={errors} />
                            </div>
                        </div>
                    </div>

                    <div className='col-12 hrWrapper'>
                        <hr />
                    </div>

                </div>

                <AvailableSeats />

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


const mapStateToProps = (state, ownProps) => {
    return {
        seatBookingData: state.admin_seats.seatBookingData,
        seatLocationList: state.seats.seatLocationList,
        activeOffice: state.shared.activeOffice,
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