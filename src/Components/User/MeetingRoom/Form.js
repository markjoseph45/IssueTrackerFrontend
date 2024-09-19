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
import { MileStoneOne } from "./../../../Utilities/Shared/MilestoneType";
import { _getMeetingRooms, _getMeetingRoomsPaginated, _saveMeetingRoom } from "../../../Store/Actions/User/MeetingActions";


const mileStoneOne = MileStoneOne();

const dataInit = {
    reqDate: '',
    reqTimeIn: '',
    reqTimeOut: '',
    meetingRoomID: '',
    type: '',
    participants: ''
};


const Form = (props) => {

    const navigate = useNavigate();

    const { meetingData, activeOffice } = props;
    const mainFocus = useRef(null);

    // Start useState

    const [errors, setErrors] = useState([]);
    const [submitStatus, setSubmitStatus] = useState(false);
    const [meetingRoomOptions, setMeetingRoomOptions] = useState([]);
    const [meetingRoomLocation, setMeetingRoomLocation] = useState('');
    const [roomData, setRoomData] = useState([])
    const [avLoading, setavLoading] = useState(false)

    // End useState

    // let tempData = { ...meetingData };
    // delete tempData.meetingRoomID
    // delete tempData.participants
    // delete tempData.type

    // useEffect(() => {
    //     meetingRoomIDHandler()
    // }, [...Object.keys(tempData).map(key => meetingData[key])])


    useEffect(() => {
        meetingRoomIDHandler()
    }, [
        meetingData.reqOffice,
        meetingData.reqDate,
        meetingData.reqTimeIn,
        meetingData.reqTimeOut
    ])
    

    const meetingRoomIDHandler = () => {
        setMeetingRoomOptions([])
        setMeetingRoomLocation('')

        setRoomData([])

        props.MEETING_DATA({
            ...meetingData,
            meetingRoomID: ''
        });

        props._getMeetingRooms(meetingData)
            .then(res => {
                let optionsArray = []
                res.data.forEach(item => {
                    optionsArray.push({ label: item.description, value: item.meetingRoomID })
                });
                setMeetingRoomOptions(optionsArray)
            })

    }

    // Start Handlers

    const errorHandler = () => {
        return errors.map((item, i) => (
            <li key={i}>{item}</li>
        ));
    }

    const submitReadyHandler = () => {
        return Object.values(meetingData).every(v => v);
    }


    const disabledMeetingRoomLocation = () => {
        return (!meetingData.reqDate || !meetingData.reqTimeIn || !meetingData.reqTimeOut) ? true : false;
    }

    const submitHandler = () => {
        setSubmitStatus(true)
        props._saveMeetingRoom(meetingData)
            .then(res => {
                if (res.data.passed) {
                    setErrors([]);
                    return navigate(`/user/seat_booking/overview/${res.data.allBooking.id}`)
                } else {
                    setErrors(res.data.errors)
                    mainFocus.current?.scrollIntoView({ behavior: 'smooth' })
                }
                setSubmitStatus(false)
            })
    }

    const locationHandler = (selected) => {
        
        setMeetingRoomLocation(selected)
        props.MEETING_DATA({
            ...meetingData,
            meetingRoomID: selected.value
        });
        setavLoading(true);
        props._getMeetingRoomsPaginated(meetingData)
        .then(res => {
            setavLoading(false);
            setRoomData(res.data)
        })
    }

    const changeHandler = (e, key) => {
        props.MEETING_DATA({
            ...meetingData,
            [key]: e.target.value
        });
    }

    // End Handlers


    // Start useEffect

    useEffect(() => {
        props.ACTIVE_MENU('meeting');
        props.MEETING_DATA(dataInit);
        props.MILESTONE_LIST(mileStoneOne);
    }, []);


    useEffect(() => {
        if (Object.keys(activeOffice).length) {
            props.MEETING_DATA({
                ...meetingData,
                meetingRoomID: ''
            });
        }
    }, [activeOffice])


    // useEffect(() => {
    //     if (meetingData.reqTimeOut){
    //         props._getMeetingRooms(meetingData)
    //             .then(res => {
    //                 let optionsArray = []
    //                 res.data.forEach(item => {
    //                     optionsArray.push({ label: item.description, value: item.meetingRoomID })
    //                 });
    //                 setMeetingRoomOptions(optionsArray)
    //             })
    //     }
    // }, [meetingData])
    

    // End useEffect


    return (
        <MainWrapper className='container-fluid'>
            <img src={Squares} alt="" className='SquareImg' />
            <div className='container' ref={mainFocus}>
                <div className='formWrapper'>

                    <Milestone />

                    <div className='row formHeader'>
                        <div className='col mt-5'>
                            <h4>Book a meeting room</h4>
                            <p>Fill out the required inputs to be able to proceed with the booking, and all available meeting rooms will be displayed after providing the desired date and time.</p>
                        </div>
                    </div>

                    <div className='row formContent mt-4'>
                    {
                            ('meetingRoomID' in errors) ?
                                <div className='col-sm-12 col-md-9'>
                                    <div className='alert alert-danger'>
                                        {errors.meetingRoomID[0]}
                                    </div>
                                </div>
                                : null
                        }
                        <div className='col-sm-12 col-md-12'>
                            <FormDate seats={meetingData} type={'user'} errors={errors} />
                        </div>

                        <div className='col-12 hrWrapper'>
                            <hr />
                        </div>

                        <div className='col-sm-12 col-md-12'>
                            <div className='row seatWrapper'>

                                <div className='col-sm-12 col-md-4 col-lg-5 mb-3'>
                                    <label className="form-label">
                                        <span>Meeting room </span>
                                        <span className='asterisk'>*</span>
                                    </label>

                                    <Sel options={meetingRoomOptions}
                                        placeholder='Select meeting room'
                                        styles={SelectStyles}
                                        isSearchable={false}
                                        onChange={locationHandler}
                                        value={meetingRoomLocation}
                                        isDisabled={disabledMeetingRoomLocation()}
                                    />
                                    {/* <small className='text-danger'>
                                        {('meetingRoomID' in errors) ? errors.meetingRoomID[0] : null}
                                        </small> */}

                                </div>

                                <div className='col-sm-12 col-md-8 col-lg-6 mb-3'>
                                    <label className="form-label me-3">
                                        <span>Meeting participants </span>
                                        <span className='asterisk'>*</span>
                                    </label>

                                    <div className="form-check form-check-inline">
                                        <input 
                                        className="form-check-input" 
                                        type="radio" 
                                        name="type" 
                                        id="internal" 
                                        value="1"
                                        onChange={(e) => changeHandler(e, 'type')}
                                        checked={meetingData.type === "1"}
                                        disabled={!meetingData.meetingRoomID} />
                                        <label className="form-check-label" htmlFor="internal">Internal</label>
                                    </div>
                                    <div className="form-check form-check-inline">
                                        <input 
                                        className="form-check-input" 
                                        type="radio" 
                                        name="type" 
                                        id="client" 
                                        value="2"
                                        onChange={(e) => changeHandler(e, 'type')}
                                        checked={meetingData.type === "2"}
                                        disabled={!meetingData.meetingRoomID} />
                                        <label className="form-check-label" htmlFor="client">Client</label>
                                    </div>

                                    <div className='textarea__container'>
                                        <textarea 
                                        placeholder='Meeting participants'
                                        rows="5" 
                                        className='form-control textarea' 
                                        maxLength={240}
                                        onChange={(e) => changeHandler(e, 'participants')}
                                        disabled={!meetingData.type}></textarea>
                                        <span className='d-block text-end'>
                                            {(meetingData.participants) ? meetingData.participants.length : 0}/{240}
                                        </span>
                                    </div>
                                    <small className='text-danger'>{('participants' in errors) ? errors.participants[0] : null}</small>
                                </div>
                            </div>
                        </div>
                        <div className='col-12 hrWrapper'>
                            <hr />
                        </div>
                    </div>

                    <AvailableSeats 
                    room={roomData} 
                    meetingData={meetingData} 
                    meetingRoomLocation={meetingRoomLocation}
                    avLoading={avLoading} />

                    <div className='row submitBtn mt-5'>
                        <div className='col text-end'>
                            <button type='button' className='btn btn-inline'
                                onClick={() => submitHandler()}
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
        activeOffice: state.shared.activeOffice,
        activeMenu: state.shared.activeMenu,
        meetingData: state.seats.seatData,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _getMeetingRooms: (data) => dispatch(
            _getMeetingRooms(data)
        ),
        _getMeetingRoomsPaginated: (data) => dispatch(
            _getMeetingRoomsPaginated(data)
        ),
        _saveMeetingRoom: (data) => dispatch(
            _saveMeetingRoom(data)
        ),
        MEETING_DATA: (data) => dispatch({
            type: "SEAT_DATA",
            payload: data
        }),
        ACTIVE_MENU: (data) => dispatch({
            type: "ACTIVE_MENU",
            payload: data
        }),
        MILESTONE_LIST: (data) => dispatch({
            type: "MILESTONE_LIST",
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

    .textarea__container {
        position: relative;
        
        .textarea {
            resize: none;
            &:disabled {
                background: #F2F2F2;
                border: 1px solid #BDBDBD
            }
        }

        .text-end {
            position: absolute;
            right: 10px;
            bottom: 5px;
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

    .form-check-input{
        box-shadow: none;
    }
    .form-check-input:checked {
        background-color: ${Colors.grenadier};
        border-color: ${Colors.grenadier};
    }

    .textarea {
        resize: none;
        
        &::placeholder {
            color: #BDBDBD;
        }

        &__container {
            position: relative;

            .text-end {
                position: absolute !important;
                right: 10px;
                bottom: 05px;
            }
        }      

    }

    @media only screen and (max-width: 600px) {
        .formWrapper{
            padding: 20px;
        }
    }


`