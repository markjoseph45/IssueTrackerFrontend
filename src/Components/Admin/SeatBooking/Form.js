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
import { _saveMultipleBooking } from '../../../Store/Actions/Admin/SeatBookingActions';
import { useNavigate } from "react-router-dom";
// const email = (auth) ? auth.CloudEmail : '';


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
    reqOffice: '',
    reqDate: '',
    reqTimeIn: '',
    reqTimeOut: '',
    reqSeatLocation: '',
    seatID: '',
};

const Form = (props) => {

    const navigate = useNavigate();

    const { seatBookingData, activeOffice, seatLocationList } = props;

    const [errors, setErrors] = useState({});
    const [addedEmp, setAddedEmp] = useState([])
    const [submitStatus, setSubmitStatus] = useState(false)

    const dataHandler = () => {
        let ReqSeatIDArray = addedEmp.map(item => {
            return {
                EmpName: item.EmpName,
                EmpType: item.EmpType,
                reqGUID: item.ReqGUID,
                reqEmail: item.reqEmail,
                ReqSeatID: item.SeatID,
                ['Employee Code']: item['Employee Code']
            }
        })
        let data = {
            reqDate: seatBookingData.reqDate,
            reqTimeIn: seatBookingData.reqTimeIn,
            reqTimeOut: seatBookingData.reqTimeOut,
            // reqOffice: seatBookingData.reqOffice,
            // adminGUID: guid,
            ReqSeatIDArray: ReqSeatIDArray
        }
        return data;
    }

    const submitReadyHandler = () => {
        let data = dataHandler();
        return Object.values(data).every(v => {
            if(v){
                return (v.length) ? true : false
            }
            return false;
        });
    }

    const submitHandler = () => {
        setSubmitStatus(true)
        let data = dataHandler();
        props._saveMultipleBooking(data)
        .then(res => {
            setSubmitStatus(false)
            if (res.data.passed === false) {
                setErrors(res.data.errors);
            } else {
                setErrors({});
                return navigate(`/admin/seat_booking/overview/${res.data.booking.id}`)
            }
        })
    }

    // Start useEffect

    useEffect(() => {
        props.MILESTONE_LIST(mileStone);
        props.SEAT_BOOKING_DATA(seatDataInit);
        props.ACTIVE_MENU('utilities');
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
                            Fill-out the required data to be able to proceed with the booking, all seats on the selected area are displayed including their status of reservation. <br/>
                            Note that you can only book multiple seats on a specific day only.
                        </p>
                    </div>
                </div>

                <div className='row formContent mt-4'>
                    <div className='col-12'>
                        
                        <FormDate seats={seatBookingData} type={'admin'} errors={errors} />

                    </div>

                    <div className='col-12 hrWrapper'>
                        <hr />
                    </div>

                    <div className='col-12'>
                        <div className='row seatWrapper'>
                            <div className='col-sm-12 col-md-4 col-lg-5 mb-3'>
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

                <AvailableSeats newAddedEmp={(item) => setAddedEmp(item)} errors={errors} activeOffice={activeOffice} />

                <div className='row submitBtn mt-5'>
                    <div className='col text-end'>
                        <button type='button' className='btn btn-inline'
                        onClick={submitHandler}
                        disabled={!submitReadyHandler() || submitStatus}>
                            {
                                (submitStatus) ? <span className="spinner-border spinner-border-sm me-2"></span> : null
                            }
                            Reserve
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
        _saveMultipleBooking: (data) => dispatch(
            _saveMultipleBooking(data)
        ),
        ACTIVE_MENU: (data) => dispatch({
            type: "ACTIVE_MENU",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Form)



const MainWrapper = Styled.div`
    margin-top: 10rem;
    margin-bottom: 5rem;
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

    @media only screen and (max-width: 600px) {
        .formWrapper{
            padding: 20px;
        }
    }
`