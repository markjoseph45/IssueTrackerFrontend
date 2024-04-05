import React, { useState, useEffect} from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import Squares from "./../../../Utilities/Images/Homepage/Squares.svg";
import ActivationSeats from "./ActivationSeats";
import { connect } from 'react-redux';
import {_getSeatlocations, _getSeats, _save} from "../../../Store/Actions/Admin/ActivationAction"
import ModalActivation from "../Shared/ModalActivation"
import ModalActivationCancel from "../Shared/ModalActivationCancel"

const toActivateInit= {
    seatCodesActivate: [],
    seatCodesDeactivate: [],
    remarks: "default"
}

const Form = (props) => {

    const { 
        seatBookingData, 
        activeOffice, 
        seatLocationList, 
        activationData, 
        toActivate 
    } = props;

    const [seatID, setSeatID] = useState(null)
    const [errors, setErrors] = useState({});
    const [modal, setModal] = useState(false);
    const [modalCancel, setModalCancel] = useState(false);
    const [toActivateValue, setToActivateValue] = useState(toActivateInit);
    const [seatDesc, setSeatDesc] = useState(null)

    // Initialized fetch data needed
    useEffect(() => {
        props.ACTIVATION_TOACTIVATE(toActivateInit)
    }, [])

    const handleSave = (e) => {
        e.preventDefault();
        setModal(true);
    }

    const handleCancel = (e) => {
        e.preventDefault();
        setModalCancel(true);
    }

    useEffect(() => {
        setToActivateValue(toActivate)
    }, [toActivate])
    
    useEffect(() => {
        if(Object.keys(activeOffice).length) {
            props._getSeatlocations(activeOffice.office_id)
        }
    }, [activeOffice])

    const handleChangeSeatLoc = (e) => {
        let seatLocId = Number(e.target.value)
        setSeatID(seatLocId)
        let location = seatLocationList.find(item => item.id === seatLocId)?.SeatLocation
        setSeatDesc(location)
        console.log('seatDesc',seatDesc)
        console.log('seatLocId',seatLocId)

        let activationData = {
            seat_location_id: seatLocId
        }
        props._getSeats(activationData)
    }

    return (
        <MainWrapper className='container-fluid'>
            <img src={Squares} alt="" className='SquareImg' />
            <div className='container'>
                <div className='formWrapper'>
                    <div className='row formHeader'>
                            <div className='col mt-5'>
                                <h4>Seat activation and deactivation</h4>
                                <p>This module will handle the activation and deactivation of seats on a selected location.
                                </p>
                            </div>
                    </div>

                    <div className='formContent mt-4'>
                        <div className='col-9'>
                            <div className='row seatWrapper'>
                                <div className='col-sm-12 col-md-4 col-lg-6 mb-3'>
                                    <label className="form-label">
                                        Seat location
                                        <span className='asterisk'>*</span>
                                    </label>
                                <select 
                                        className="form-select form-select__seat-location" 
                                        onChange={handleChangeSeatLoc}
                                        defaultValue={'default'}
                                        disabled={!Object.keys(activeOffice).length}
                                    >
                                    <option value='default' className='d-none'>Select seat location</option>
                                    {seatLocationList.map(option => (
                                        <option 
                                        key={option.id} 
                                        value={option.id}>
                                            {option.SeatLocation}
                                        </option>
                                    ))}
                                </select>
                                </div>
                            </div>
                        </div>
                        <div>
                            { (!Object.keys(activationData).length) ?
                            (<div className='row mt-5 mb-5 text-center noSeatsWrapper'>
                                <div className='col'>
                                    <p>To view the list of seats, please select a seat location.</p>
                                </div>
                            </div>) 
                            : (<>                      
                                <div className='col-12 hrWrapper'>
                                    <hr />
                                </div>
                                <ActivationSeats 
                                props={props} 
                                locationId={seatID}
                                seatDesc={seatDesc}
                                />
                            </>)
                            }
                        </div>
                    </div>

                    <div className='row submitBtn mt-5'>
                        <div className='col text-end'>
                            <button 
                            type='button' 
                            className='btn btn-inline cancelBtn'
                            disabled={!toActivateValue.seatCodesDeactivate.length && !toActivateValue.seatCodesActivate.length}
                            onClick={handleCancel}
                            >
                                Cancel
                            </button>
                            <button 
                                type='button' 
                                className='btn btn-inline saveBtn' 
                                onClick={handleSave}
                                disabled={!toActivateValue.seatCodesDeactivate.length &&!toActivateValue.seatCodesActivate.length}
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
                <ModalActivation props={props} modal={modal} setModal={setModal} activationType={'Seat'}/>
                <ModalActivationCancel props={props} modalCancel={modalCancel} setModalCancel={setModalCancel} activationType={'Seat'}/>
            </div>

        </MainWrapper>
    )
}

const mapStateToProps = (state, ownProps) => {
    return {
        seatBookingData: state.admin_seats.seatBookingData,
        seatLocationList: state.seats.seatLocationList,
        activeOffice: state.shared.activeOffice,
        activationData: state.activation.activationData,
        toActivate: state.activation.toActivate
    }
}


const mapDispatchToProps = (dispatch) => {
    return {
        _getSeatlocations: (data) => dispatch(
            _getSeatlocations(data)
        ),
        _save: (data) => dispatch(
            _save(data)
        ),
        SEAT_BOOKING_DATA: (data) => dispatch({
            type: "SEAT_BOOKING_DATA",
            payload: data
        }),
        _getSeats: (data) => dispatch(
            _getSeats(data)
        ),
        ACTIVATION_SEATS: (data) => dispatch({
            type: "ACTIVATION_SEATS",
            payload: data
        }),
        ACTIVATION_TOACTIVATE: (data) => dispatch({
            type: "ACTIVATION_TOACTIVATE",
            payload: data
        })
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

    .noSeatsWrapper{
        p{
            font-weight: bold;
        }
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

        .formContent {
            label{
                font-weight: 600;
            }

            .asterisk{
                color: ${Colors.grenadier};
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

    .submitBtn{
        .saveBtn {
            background: ${Colors.grenadier};
            color: ${Colors.white};
            height: 45px;
            padding: 0 30px;
            border-radius: 4px;
        }

        .cancelBtn {
            background: ${Colors.white};
            color: ${Colors.black};
            height: 45px;
            padding: 0 30px;
            border-radius: 4px;
            margin-right: 10px;
            border: 1px solid ${Colors.black};
        }
    }

`

