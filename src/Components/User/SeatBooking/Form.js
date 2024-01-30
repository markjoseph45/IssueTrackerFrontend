import React, { useState, useEffect, useRef } from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import Milestone from "./../../Shared/Milestone";
import AvailableSeats from "./AvailableSeats";
import Squares from "./../../../Utilities/Images/Homepage/Squares.svg";
import { connect } from 'react-redux';
import { _checkBooking, _getSeatCode, _getSeatCodePagination, _getSeatlocations, _saveSeatBooking } from '../../../Store/Actions/User/SeatActions';
import Sel from 'react-select'
import { useNavigate } from "react-router-dom";
import FormDate from "./../../Shared/FormDate";
import Select from "./../../Shared/Select";
import SelectStyles from "./../../../Utilities/Styles/SelectStyles";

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
    seatID: ''
};

const Form = (props) => {

    const { seatData, seatCodeList } = props;

    const navigate = useNavigate();

    const [errors, setErrors] = useState({});
    const [seatCodeOptions, setSeatCodeOptions] = useState([])
    const [seatID, setSeatID] = useState('')
    const [submitStatus, setSubmitStatus] = useState(false)
    const [duplicate, setDuplicate] = useState(false)

    const handleSelectChange = (selected) => {
        setSeatID(selected);
    };


    const saveHandler = () => {
        props._saveSeatBooking(seatData)
        .then(res => {
            setSubmitStatus(false)
            if(res.data.passed === false){
                setErrors(res.data.errors);
            }else{
                setErrors({});
                setDuplicate(false);
                return navigate(`/user/seat_booking/overview/${seatData.reqDate}`)
            }
        })
    }

    const submitHandler = () => {
        setSubmitStatus(true)
        props._checkBooking(seatData)
        .then(res => {
            let hasPrevBooking = res.data[0].hasPrevBooking;
            if (hasPrevBooking === '1'){
                setDuplicate(true);
                setSubmitStatus(false)
            }else{
                saveHandler();
            }
        })
    }

    const submitReadyHandler = () => {
        return Object.values(seatData).every(v => v);
    }

    // End Handlers


    // Start useEffect
    useEffect(() => {
    /*  Original code Start
        let codeArray = []
        seatCodeList.forEach(item => {
            codeArray.push({ label: item.SeatID, value: item.SeatID })
        });
        setSeatCodeOptions(codeArray)
        Original code end
   */
        // console.log(seatCodeList)
        // console.log(seatData.reqSeatLocation)
        const reqSeatLocation = seatData.reqSeatLocation
        // console.log(reqSeatLocation)
        let filteredSeats = seatCodeList
        .filter(item => (item.SeatLocation === reqSeatLocation))
        .map(item => ({ label: item.SeatID, value:item.SeatID}))
        // .sort((a,b) => 
        //     {
        //         if (a.value > b.value) {
        //             return 1 ;
        //         } else {
        //             return -1;
        //         }
        //     }
        // )

        console.log(filteredSeats)
        setSeatCodeOptions(filteredSeats)
        
    }, [seatCodeList])


    useEffect(() => {
        setSeatID('')
        setSeatCodeOptions([])
    }, [seatData.reqSeatLocation])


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
        props.SEAT_DATA(seatDataInit);
        setSeatCodeOptions([])
        props.ACTIVE_MENU('seat')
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
                        {
                            (duplicate) ?
                            <div className='alert alert-danger'>
                                Sorry but a booking request with this timestamp has already been saved previously.
                            </div>
                            : null
                        }

                        <FormDate seats={seatData} type={'user'} errors={errors} />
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
                                <Select seats={seatData} type={'user'} errors={errors} />
                            </div>

                            <div className='col-sm-12 col-md-4 col-lg-4 mb-3'>
                                <label className="form-label">
                                    Seat number
                                    <span className='asterisk'>*</span>
                                </label>

                                <Sel options={seatCodeOptions}
                                    placeholder='Select seat number'
                                    styles={SelectStyles}
                                    isSearchable={false}
                                    onChange={handleSelectChange}
                                    value={seatID}
                                    isDisabled={!seatData.reqSeatLocation || !seatCodeOptions.length} />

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
        activeOffice: state.shared.activeOffice,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _getSeatlocations: (data) => dispatch(
            _getSeatlocations(data)
        ),
        _getSeatCode: (data) => dispatch(
            _getSeatCode(data)
        ),
        _getSeatCodePagination: (data) => dispatch(
            _getSeatCodePagination(data)
        ),
        _checkBooking: (data) => dispatch(
            _checkBooking(data)
        ),
        SEAT_DATA: (data) => dispatch({
            type: "SEAT_DATA",
            payload: data
        }),
        _saveSeatBooking: (data) => dispatch(
            _saveSeatBooking(data)
        ),
        SEAT_PAGINATION: (data) => dispatch({
            type: "SEAT_PAGINATION",
            payload: data
        }),
        MILESTONE_LIST: (data) => dispatch({
            type: "MILESTONE_LIST",
            payload: data
        }),
        ACTIVE_MENU: (data) => dispatch({
            type: "ACTIVE_MENU",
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
