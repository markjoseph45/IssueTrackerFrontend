import React, { useState, useEffect, useRef } from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import Milestone from "./../../Shared/Milestone";
import AvailableSeats from "./AvailableSeats";
import Squares from "./../../../Utilities/Images/Homepage/Squares.svg";
import { connect } from 'react-redux';
import { _getSeatCode, _getSeatCodePagination, _getSeatlocations, _saveSeatBooking } from "./../../../Store/Actions/User/SeatActions";
import { _saveParking, _saveParkingAndSeats, _storeParking } from "./../../../Store/Actions/User/ParkingAction";
import Sel from 'react-select'
import { useNavigate } from "react-router-dom";
import FormDate from "./../../Shared/FormDate";
import Select from "./../../Shared/Select";
import SelectStyles from "./../../../Utilities/Styles/SelectStyles";
import { MileStoneOne } from "./../../../Utilities/Shared/MilestoneType";


const mileStoneOne = MileStoneOne();


const seatDataInit = {
    reqOffice: '',
    reqDate: '',
    reqTimeIn: '',
    reqTimeOut: '',
    reqSeatLocation: '',
    seatID: ''
};

const Form = (props) => {

    const { seatData, seatCodeList, parkingSeatData, officeList } = props;

    const mainFocus = useRef(null);

    useEffect(() => {
        if (Object.keys(parkingSeatData).length) {
            if (officeList.length) {
                let officeItem = officeList.find(item => item.OfficeName === parkingSeatData.reqOffice);
                props.ACTIVE_OFFICE(officeItem)
                props.SEAT_DATA({
                    ...seatData,
                    reqOffice: parkingSeatData.reqOffice,
                    reqDate: parkingSeatData.reqDate,
                    reqTimeIn: '',
                    reqTimeOut: ''
                });
            }
        }
    }, [officeList])
    

    const navigate = useNavigate();

    const [errors, setErrors] = useState([]);
    const [seatCodeOptions, setSeatCodeOptions] = useState([])
    const [seatID, setSeatID] = useState('')
    const [submitStatus, setSubmitStatus] = useState(false)
    const [avLoading, setavLoading] = useState(false)

    const handleSelectChange = (selected) => {
        setSeatID(selected);
    };

    const submitHandler = () => {
        setSubmitStatus(true)

        // save seats
        props._saveSeatBooking(seatData)
        .then(seatRes => {

            if (seatRes.data.passed) {
                setErrors([]);

                // save parking
                if (Object.keys(parkingSeatData).length){
                    props._storeParking(parkingSeatData)
                        .then(parkingRes => {
                            if (parkingRes.data.passed){
                                // save parking and seats
                                props._saveParkingAndSeats({
                                    parking_ref: parkingRes.data.allBooking.id,
                                    seat_ref: seatRes.data.allBooking.id
                                })
                                    .then(res => {
                                        props.PARKING_SEAT_DATA({}) // clear parking seat data
                                        return navigate(`/user/seat_booking/overview/${parkingRes.data.allBooking.id}`)
                                    })
                            }else{
                                alert('Cant save parking! sorry but a booking request with this timestamp and parking slot has already been saved.')
                                window.location.href = '/user/parking_slot';
                            }
                        })
                }else{
                    return navigate(`/user/seat_booking/overview/${seatRes.data.allBooking.id}`)
                }
            } else {
                setErrors(seatRes.data.errors)
                setSubmitStatus(false)
                mainFocus.current?.scrollIntoView({ behavior: 'smooth' })
            }
        })
    }

    const submitReadyHandler = () => {
        return Object.values(seatData).every(v => v);
    }

    const errorHandler = () => {
        return errors.map((item, i) => (
            <li key={i}>{item}</li>
        ));
    }

    const goParkingPage = () => {
        return navigate(`/user/parking_slot`)
    }

    const seatCodeHandler = () => {
        let newSeatData = { ...seatData }
        delete newSeatData.seatID
        if (Object.values(newSeatData).every(v => v)){
            setSeatID('')
            setSeatCodeOptions([])
            props._getSeatCode({
                ...seatData,
                seatlocation: seatData.reqSeatLocation
            });

            setavLoading(true);
            props._getSeatCodePagination({
                ...seatData,
                seatlocation: seatData.reqSeatLocation,
                page: 1
            })
            .then( res => {
                setavLoading(false);
            })
        }
    }

    // End Handlers


    // Start useEffect
    useEffect(() => {
        const reqSeatLocation = seatData.reqSeatLocation
        let filteredSeats = seatCodeList
        .filter(item => (item.SeatLocation === reqSeatLocation))
        .map(item => ({ label: item.SeatID, value:item.SeatID}))
        
        setSeatCodeOptions(filteredSeats)
    }, [seatCodeList])


    // let tempSeatData = {...seatData};
    // delete tempSeatData.seatID

    // useEffect(() => {
    //     seatCodeHandler()
    // }, [...Object.keys(tempSeatData).map(key => seatData[key])])

    useEffect(() => {
        seatCodeHandler()
    }, [
        seatData.reqDate,
        seatData.reqOffice,
        seatData.reqSeatLocation,
        seatData.reqTimeIn,
        seatData.reqTimeOut
    ])
    
    useEffect(() => {
        if (seatID) {
            props.SEAT_DATA({
                ...seatData,
                seatID: seatID.value
            });
        }
    }, [seatID])


    useEffect(() => {
        props.MILESTONE_LIST(mileStoneOne)
        // props.SEAT_DATA(seatDataInit);
        setSeatCodeOptions([])
        props.ACTIVE_MENU('seat')
    }, [])

        // removing the value for parking if the start/end time and date change
        useEffect(() => {
            props.SEAT_DATA({
                ...seatData,
                reqSeatLocation: '',
                seatID: ''
            });
    }, [seatData.reqDate, seatData.reqTimeIn, seatData.reqTimeOut])
    // End useEffect

    
  return (
    <MainWrapper className='container-fluid'>
        <img src={Squares} alt="" className='SquareImg' />
        <div className='container' ref={mainFocus}>
            <div className='formWrapper'>
                
                <Milestone/>

                <div className='row formHeader'>
                    <div className='col mt-5'>
                        <h4>Book a seat</h4>
                        <p>Fill-out the required data to be able to proceed with the reservation.</p>
                    </div>
                </div>

                <div className='row formContent mt-4'>
                    {
                        ('seatID' in errors) ?
                            <div className='col-sm-12 col-md-9'>
                                <div className='alert alert-danger'>
                               {errors.seatID[0]}
                                </div>
                            </div>
                            : null
                    }
                    <div className='col-sm-12 col-md-12'>
                        <FormDate seats={seatData} type={'user'} errors={errors} />
                    </div>

                    <div className='col-12 hrWrapper'>
                        <hr />
                    </div>

                    <div className='col-sm-12 col-md-12'>
                        <div className='row seatWrapper'>

                            <div className='col-sm-12 col-md-4 col-lg-5 mb-3'>
                                <label className="form-label">
                                    Seat location
                                    <span className='asterisk'>*</span>
                                </label>
                                <Select seats={seatData} type={'user'} errors={errors} />

                            </div>

                            <div className='col-sm-12 col-md-4 col-lg-6 mb-3'>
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
                            </div>
                        </div>
                    </div>

                    <div className='col-12 hrWrapper'>
                        <hr />
                    </div>

                </div>

                <AvailableSeats avLoading={avLoading} />

                <div className='row submitBtn mt-5'>
                    {
                        (Object.keys(parkingSeatData).length) ?
                              <div className='col text-start'>
                                  <button type='button' className='btn btn-outline-dark goBack' onClick={() => goParkingPage()}>
                                      Go back
                                  </button>
                              </div>
                        : null
                    }
                    <div className='col text-end'>
                        <button type='button' className='btn btn-inline submit'
                              onClick={() => submitHandler()}
                              disabled={!submitReadyHandler() || submitStatus}>
                              {(submitStatus) ? <span className="spinner-border spinner-border-sm me-2"></span> : null}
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
        seatData: state.seats.seatData,
        seatLocationList: state.seats.seatLocationList,
        seatCodeList: state.seats.seatCodeList,
        activeOffice: state.shared.activeOffice,
        officeList: state.shared.officeList,
        parkingSeatData: state.seats.parkingSeatData,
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
        SEAT_DATA: (data) => dispatch({
            type: "SEAT_DATA",
            payload: data
        }),
        _saveSeatBooking: (data) => dispatch(
            _saveSeatBooking(data)
        ),
        _saveParking: (data) => dispatch(
            _saveParking(data)
        ),
        _storeParking: (data) => dispatch(
            _storeParking(data)
        ),
        _saveParkingAndSeats: (data) => dispatch(
            _saveParkingAndSeats(data)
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
        PARKING_SEAT_DATA: (data) => dispatch({
            type: "PARKING_SEAT_DATA",
            payload: data
        }),
        ACTIVE_OFFICE: (data) => dispatch({
            type: "ACTIVE_OFFICE",
            payload: data
        })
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
        @media only screen and (max-width: 1400px) {
            padding: 3rem;
        }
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
                    z-index: 4;
                    &:focus{
                        outline: none !important;
                        box-shadow: none;
                        z-index: 4;
                    }
                }
            }
        }
        .submitBtn{
            button{
                height: 45px;
                padding: 0 30px;
                border-radius: 4px;
                &.submit{
                    background: ${Colors.grenadier};
                    color: ${Colors.white};
                }
                &.goBack{
                    background: ${Colors.white};
                    color: ${Colors.black};
                }
            }
        }
    }

    @media only screen and (max-width: 600px) {
        .formWrapper{
            padding: 20px;
        }
    }
`
