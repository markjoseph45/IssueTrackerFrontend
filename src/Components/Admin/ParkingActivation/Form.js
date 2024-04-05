import React, { useState,useEffect} from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import Squares from "./../../../Utilities/Images/Homepage/Squares.svg";
import ActivationParking from "./ActivationParking";
import { connect } from 'react-redux';
import {_getParkingLocations, _getParkings, _saveParking} from "../../../Store/Actions/Admin/ActivationAction"
import ModalActivation from "../Shared/ModalActivation"
import ModalActivationCancel from "../Shared/ModalActivationCancel"

const toActivateInit= {
    parkingActivate: [],
    parkingDeactivate: [],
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

    const [parkingID, setParkingID] = useState(null)
    const [errors, setErrors] = useState({});
    const [modal, setModal] = useState(false);
    const [modalCancel, setModalCancel] = useState(false);
    const [toActivateValue, setToActivateValue] = useState(toActivateInit);
    const [seatDesc, setSeatDesc] = useState(null)

    useEffect(() => {
        console.log(toActivateValue)
    }, [toActivateValue])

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
            props._getParkingLocations(activeOffice.office_id)
        }
    }, [activeOffice])

    const handleChangeParkingLoc = (e) => {
        let parkingLocId = e.target.value
        setParkingID(parkingLocId)
        let location = seatLocationList.find(item => item.parkingLocationID === parkingLocId)?.desc
        setSeatDesc(location)
        console.log('seatDesc', seatDesc)
        console.log('parkingLocId',parkingLocId)
        let activationData = {
            parkingLocationID: parkingLocId
        }
        props._getParkings(activationData)
    }

    return (
        <MainWrapper className='container-fluid'>
            <img src={Squares} alt="" className='SquareImg' />
            <div className='container'>
                <div className='formWrapper'>

                    <div className='row formHeader'>
                            <div className='col mt-5'>
                                <h4>Parking slot activation and deactivation</h4>
                                <p>This module will handle the activation and deactivation of parking slots on a selected location.</p>
                            </div>
                    </div>

                    <div className='formContent mt-4'>
                        <div className='col-9'>
                            <div className='row seatWrapper'>
                                <div className='col-sm-12 col-md-4 col-lg-6 mb-3'>
                                    <label className="form-label">
                                        Parking location
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <select 
                                            className="form-select form-select__seat-location" 
                                            onChange={handleChangeParkingLoc}
                                            defaultValue={'default'}
                                            disabled={!Object.keys(activeOffice).length}
                                        >
                                        <option value='default' className='d-none'>Select parking area</option>
                                        {seatLocationList.map(option => (
                                            <option 
                                            key={option.parkingLocationID} 
                                            value={option.parkingLocationID}>
                                                {option.desc}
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
                                        <p>To view the list of parking slot , please select a parking location.</p>
                                    </div>
                                </div>) 
                                : (<>                      
                                    <div className='col-12 hrWrapper'>
                                        <hr />
                                    </div>
                                    <ActivationParking 
                                    props={props} 
                                    locationId={parkingID}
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
                            disabled={!toActivateValue.parkingActivate.length && !toActivateValue.parkingDeactivate.length}
                            onClick={handleCancel}
                            >
                                Cancel
                            </button>
                            <button 
                                type='button' 
                                className='btn btn-inline saveBtn' 
                                onClick={handleSave}
                                disabled={!toActivateValue.parkingActivate.length && !toActivateValue.parkingDeactivate.length}
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
                <ModalActivation props={props} modal={modal} setModal={setModal} activationType={'Parking slot'}/>
                <ModalActivationCancel props={props} modalCancel={modalCancel} setModalCancel={setModalCancel} activationType={'Parking slot'}/>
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
        _getParkingLocations: (data) => dispatch(
            _getParkingLocations(data)
        ),
        _saveParking: (data) => dispatch(
            _saveParking(data)
        ),
        SEAT_BOOKING_DATA: (data) => dispatch({
            type: "SEAT_BOOKING_DATA",
            payload: data
        }),
        _getParkings: (data) => dispatch(
            _getParkings(data)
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

