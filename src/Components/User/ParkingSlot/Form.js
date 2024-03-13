import React, { useState, useEffect, useRef } from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import Milestone from "./../../Shared/Milestone";
import AvailableSeats from "./AvailableSeats";
import Squares from "./../../../Utilities/Images/Homepage/Squares.svg";
import { connect } from 'react-redux';
import Sel from 'react-select'
import { useNavigate } from "react-router-dom";
import FormDate from "./../../Shared/FormDate";
import SelectStyles from "./../../../Utilities/Styles/SelectStyles";
import { _getParkingLocation, _getParkingSlots, _getParkingSlotsPaginate, _saveParking } from '../../../Store/Actions/User/ParkingAction';
import { MileStoneOne } from "./../../../Utilities/Shared/MilestoneType";

const mileStoneOne = MileStoneOne();

const dataInit = {
    reqOffice: '',
    reqDate: '',
    reqTimeIn: '',
    reqTimeOut: '',
    parkingLocationID: '',
    parkingID: ''
};

const Form = (props) => {

    const { activeOffice, parkingData } = props;

    const navigate = useNavigate();

    const [submitStatus, setSubmitStatus] = useState(false)
    const [errors, setErrors] = useState([]);
    const [prkLocOptions, setPrkLocOptions] = useState([])
    const [prkSlotOptions, setPrkSlotOptions] = useState([])
    const [parkingLocation, setParkingLocation] = useState('')
    const [slotID, setSlotID] = useState('')
    const [slotsData, setSlotsData] = useState([])


    // Start Handlers

    const disabledPrkLocation = () => {
        return (!parkingData.reqDate || !parkingData.reqTimeIn || !parkingData.reqTimeOut) ? true : false;
    }

    const disabledSlot = () => {
        return (!parkingData.parkingLocationID || !prkSlotOptions.length) ? true : false;
    }    

    const submitHandler = () => {
        setSubmitStatus(true)
        props._saveParking({
            ...parkingData,
            parkingID: parkingData.parkingID
        })
        // .then(res => {
        //     if (res.data.passed) {
        //         setErrors([]);
        //         return navigate(`/user/seat_booking/overview/${parkingData.reqDate}`)
        //     } else {
        //         setErrors(res.data.errors)
        //     }
        //     setSubmitStatus(false)
        // })

        
    }

    const submitReadyHandler = () => {
        return Object.values(parkingData).every(v => v);
    }

    const locationHandler = (selected) => {

        setPrkSlotOptions([])
        setSlotID('')

        setParkingLocation(selected)

        props.MEETING_DATA({
            ...parkingData,
            parkingLocationID: selected.value,
            parkingID: ''
        });

        props._getParkingSlots({
            ...parkingData,
            parkingLocationID: selected.value
        })
        .then(res => {
            let optionsArray = []
            res.data.forEach(item => {
                optionsArray.push({ label: item.code, value: item.parkingID })
            });
            setPrkSlotOptions(optionsArray)
        })

        getParkingSlotPaginate(selected);

    }

    const getParkingSlotPaginate = (selected) => {
        props._getParkingSlotsPaginate({
            ...parkingData,
            parkingLocationID: selected.value,
            page: 1
        })
        .then(res => {
            setSlotsData(res.data)
        })
    }

    const slotHandler = (selected) => {
        setSlotID(selected)
        props.MEETING_DATA({
            ...parkingData,
            parkingID: selected.value
        });
    }

    const errorHandler = () => {
        return errors.map((item, i) => (
            <li key={i}>{item}</li>
        ));
    }

    // End Handlers


    // Start UseEffect

    useEffect(() => {
        props.MILESTONE_LIST(mileStoneOne)
        props.MEETING_DATA(dataInit);
        props.ACTIVE_MENU('parking')
    }, [])

    useEffect(() => {
        if (Object.keys(activeOffice).length) {

            props.MEETING_DATA({
                ...parkingData,
                parkingLocationID: '',
                parkingID: ''
            });

            props._getParkingLocation({
                office_id: activeOffice.office_id
            })
                .then(res => {
                    let optionsArray = []
                    res.data.forEach(item => {
                        optionsArray.push({ label: item.desc, value: item.parkingLocationID })
                    });
                    setPrkLocOptions(optionsArray)
                })
        }
    }, [activeOffice])

    // End UseEffect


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

                        {
                            (errors.length) ?
                                <div className='col-sm-12 col-md-9'>
                                    <div className='alert alert-danger'>
                                        <ul>
                                            {errorHandler()}
                                        </ul>
                                    </div>
                                </div>
                            : null
                        }

                        <div className='col-sm-12 col-md-9'>
                            <FormDate seats={parkingData} type={'user'} errors={errors} />
                        </div>

                        <div className='col-12 hrWrapper'>
                            <hr />
                        </div>

                        <div className='col-sm-12 col-md-9'>
                            <div className='row seatWrapper'>

                                <div className='col-sm-12 col-md-4 col-lg-4 mb-3'>
                                    <label className="form-label">
                                        <span>Parking location </span>
                                        <span className='asterisk'>*</span>
                                    </label>

                                    <Sel options={prkLocOptions}
                                        placeholder='Select parking location'
                                        styles={SelectStyles}
                                        isSearchable={false}
                                        onChange={locationHandler}
                                        value={parkingLocation}
                                        isDisabled={disabledPrkLocation()}
                                         />

                                </div>

                                <div className='col-sm-12 col-md-4 col-lg-4 mb-3'>
                                    <label className="form-label">
                                        <span>Parking slot </span>
                                        <span className='asterisk'>*</span>
                                    </label>

                                    <Sel options={prkSlotOptions}
                                        placeholder='Select parking slot'
                                        styles={SelectStyles}
                                        isSearchable={false}
                                        onChange={slotHandler}
                                        value={slotID}
                                        isDisabled={disabledSlot()} />

                                </div>

                            </div>
                        </div>

                        <div className='col-12 hrWrapper'>
                            <hr />
                        </div>

                    </div>

                    <AvailableSeats slots={slotsData} parkingData={parkingData} />

                    <div className='row submitBtn mt-5'>
                        <div className='col text-end'>
                            <button type='button' className='btn btn-inline'
                                onClick={() => submitHandler()}
                                disabled={!submitReadyHandler() || submitStatus}>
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
        parkingData: state.seats.seatData,
        activeOffice: state.shared.activeOffice,
        activeMenu: state.shared.activeMenu,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _getParkingSlots: (data) => dispatch(
            _getParkingSlots(data)
        ),
        _getParkingSlotsPaginate: (data) => dispatch(
            _getParkingSlotsPaginate(data)
        ),
        MEETING_DATA: (data) => dispatch({
            type: "SEAT_DATA",
            payload: data
        }),
        _saveParking: (data) => dispatch(
            _saveParking(data)
        ), 
        MILESTONE_LIST: (data) => dispatch({
            type: "MILESTONE_LIST",
            payload: data
        }),
        _getParkingLocation: (data) => dispatch(
            _getParkingLocation(data)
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
