import React, { useState , useEffect} from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import Squares from "./../../../Utilities/Images/Homepage/Squares.svg";
import ActivationMeetingRoom from "./ActivationMeetingRoom";
import { connect } from 'react-redux';
import {_getMeetingRooms, _getMeetingRoomLocations, _saveMeetingRoom} from "../../../Store/Actions/Admin/ActivationAction"
import ModalActivation from "../Shared/ModalActivation"
import ModalActivationCancel from "../Shared/ModalActivationCancel"

const toActivateInit= {
    meetingActivate: [],
    meetingDeactivate: [],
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

    const [meetingRoomID, setMeetingRoomID] = useState(null)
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
            props._getMeetingRoomLocations(activeOffice.office_id)
        }
    }, [activeOffice])

    const handleChangeMeetingRoomLoc = (e) => {
        let meetingRoomLocId =  e.target.value
        setMeetingRoomID(meetingRoomLocId)
        let location = seatLocationList.find(item => item.meeting_floor_id === meetingRoomLocId)?.desc
        setSeatDesc(location)
        console.log('setSeatDesc', seatLocationList)
        console.log('setSeatDesc', location)
        console.log('meetingRoomLocId',meetingRoomLocId)

        let activationData = {
            meeting_floor_id: meetingRoomLocId
        }
        props._getMeetingRooms(activationData)
    }

    return (
        <MainWrapper className='container-fluid'>
            <img src={Squares} alt="" className='SquareImg' />
            <div className='container'>
                <div className='formWrapper'>
                    <div className='row formHeader'>
                            <div className='col mt-5'>
                                <h4>Meeting room activation and deactivation Test prod</h4>
                                <p>This module will handle the activation and deactivation of meeting rooms on a selected location.
                                </p>
                            </div>
                    </div>

                    <div className='formContent mt-4'>
                        <div className='col-9'>
                            <div className='row '>
                                <div className='col-sm-12 col-md-4 col-lg-6 mb-3'>
                                    <label className="form-label">
                                        Meeting room location
                                        <span className='asterisk'>*</span>
                                    </label>
                                    <select 
                                        className="form-select form-select__seat-location" 
                                        onChange={handleChangeMeetingRoomLoc}
                                        defaultValue={'default'}
                                        disabled={!Object.keys(activeOffice).length}
                                    >
                                        <option value='default' className='d-none'>Select meeting room location</option>
                                        {seatLocationList.map(option => (
                                            <option 
                                            key={option.meeting_floor_id} 
                                            value={option.meeting_floor_id}>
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
                                        <p>To view the list of meeting rooms, please select a meeting room location.</p>
                                    </div>
                                </div>) 
                                : (<>                      
                                    <div className='col-12 hrWrapper'>
                                        <hr />
                                    </div>
                                    <ActivationMeetingRoom 
                                    props={props} 
                                    locationId={meetingRoomID}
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
                            disabled={!toActivateValue.meetingDeactivate.length && !toActivateValue.meetingActivate.length}
                            onClick={handleCancel}
                            >
                                Cancel
                            </button>
                            <button 
                                type='button' 
                                className='btn btn-inline saveBtn' 
                                onClick={handleSave}
                                disabled={!toActivateValue.meetingDeactivate.length &&!toActivateValue.meetingActivate.length}
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
                <ModalActivation props={props} modal={modal} setModal={setModal} activationType={'Meeting room'}/>
                <ModalActivationCancel props={props} modalCancel={modalCancel} setModalCancel={setModalCancel} activationType={'Meeting room'}/>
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
        _getMeetingRoomLocations: (data) => dispatch(
            _getMeetingRoomLocations(data)
        ),
        _getMeetingRooms: (data) => dispatch(
            _getMeetingRooms(data)
        ),
        _saveMeetingRoom: (data) => dispatch(
            _saveMeetingRoom(data)
        ),
        SEAT_BOOKING_DATA: (data) => dispatch({
            type: "SEAT_BOOKING_DATA",
            payload: data
        }),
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
