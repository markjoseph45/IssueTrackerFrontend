import React, { useState, useEffect, useRef } from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import Milestone from "./../../Shared/Milestone";
import AvailableSeats from "./AvailableSeats";
import Squares from "./../../../Utilities/Images/Homepage/Squares.svg";
import Close from "./../../../Utilities/Images/Overview/close-fill.svg";
import { connect } from 'react-redux';
import Sel from 'react-select'
import { useNavigate } from "react-router-dom";
import FormDate from "./../../Shared/FormDate";
import SelectStyles from "./../../../Utilities/Styles/SelectStyles";
import { _getParkingLocation, _getParkingSlots, _getParkingSlotsPaginate, _saveParking, _noSeatBooking, _validateParking } from '../../../Store/Actions/User/ParkingAction';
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
    const mainFocus = useRef(null);

    const [submitStatus, setSubmitStatus] = useState(false)
    const [errors, setErrors] = useState([]);
    const [prkLocOptions, setPrkLocOptions] = useState([])
    const [prkSlotOptions, setPrkSlotOptions] = useState([])
    const [parkingLocation, setParkingLocation] = useState('')
    const [slotID, setSlotID] = useState('')
    const [slotsData, setSlotsData] = useState([])
    const [modal, setModal] = useState(false);
    const [modalReason, setModalReason] = useState(false);
    const [textareaValue, setTextareaValue] = useState('')
    const [avLoading, setavLoading] = useState(false)
    const textCount = textareaValue.length
    

    const toggleModal = (btnType) => {
        if (btnType === 'no') {
            setModal(!modal);
            setModalReason(!modalReason)
        } else if (btnType === 'yes') { // store parking data on redux

            props.PARKING_SEAT_DATA({
                ...parkingData,
                parkingID: parkingData.parkingID
            });
            return navigate(`/user/seat_booking`);
        }  else if (btnType === 'cancel') {
            setTextareaValue('')
            setModalReason(!modalReason)
        }  else if (btnType === 'proceed') {
            setSubmitStatus(true)
            props._saveParking({
                ...parkingData,
                parkingID: parkingData.parkingID
            }).then(res => {
                const all_booking_id = res.data.allBooking.id
                props._noSeatBooking({
                    reason: textareaValue,
                    all_booking_id: all_booking_id
                })
                setSubmitStatus(false)
                return navigate(`/user/seat_booking/overview/${all_booking_id}`)
            })
        } else {
            return setModal(!modal);
        }
    };

    const handleTextareaChange = (e) => {
        setTextareaValue(e.target.value)
    }


    // Start Handlers

    const disabledPrkLocation = () => {
        return (!parkingData.reqDate || !parkingData.reqTimeIn || !parkingData.reqTimeOut) ? true : false;
    }

    

    const disabledSlot = () => {
        return (!parkingData.parkingLocationID || !prkSlotOptions.length) ? true : false;
    }    

    const submitHandler = () => {
        setSubmitStatus(true)
        props._validateParking(parkingData)
        .then(res => {
            if(res.data.passed){
                if (res.data.hasSeatBooking){ // if has seat booking
                    return window.location.href = `/user/seat_booking/overview/${res.data.allBooking.id}`;
                }else{ // show modal
                    setModal(true)
                }
            }else{
                setErrors(res.data.errors)
                mainFocus.current?.scrollIntoView({ behavior: 'smooth' })
            }
            setSubmitStatus(false)
        })
    }

    const submitReadyHandler = () => {
        return Object.values(parkingData).every(v => v);
    }

    const locationHandler = (selected) => {
        setParkingLocation(selected)
        props.MEETING_DATA({
            ...parkingData,
            parkingLocationID: selected.value,
            parkingID: ''
        });
        // parkingSlotHandler()
    }


    const parkingSlotHandler = () => {
        setPrkSlotOptions([])
        setSlotID('')

        props._getParkingSlots({
            ...parkingData
            // parkingLocationID: parkingData.parkingLocationID
        })
            .then(res => {
                let optionsArray = []
                res.data.forEach(item => {
                    optionsArray.push({ label: item.code, value: item.parkingID })
                });
                setPrkSlotOptions(optionsArray)
            })

        // getParkingSlotPaginate(selected);
        getParkingSlotPaginate();
    }

    const getParkingSlotPaginate = () => {
        setSlotsData([])
        setavLoading(true);
        props._getParkingSlotsPaginate({
            ...parkingData,
            // parkingLocationID: selected.value,
            page: 1
        })
        .then(res => {
            setavLoading(false);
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

    // const errorHandler = () => {
    //     return errors.map((item, i) => (
    //         <li key={i}>{item}</li>
    //     ));
    // }

    // End Handlers


    // Start UseEffect

    useEffect(() => {
        props.MILESTONE_LIST(mileStoneOne)
        props.MEETING_DATA(dataInit);
        props.ACTIVE_MENU('parking')
    }, [])


    // let tempParkingData = { ...parkingData };
    // delete tempParkingData.parkingID

    // useEffect(() => {
    //     parkingSlotHandler()
    // }, [...Object.keys(tempParkingData).map(key => parkingData[key])])


    useEffect(() => {
        parkingSlotHandler()
    }, [
        parkingData.reqOffice,
        parkingData.reqDate,
        parkingData.reqTimeIn,
        parkingData.reqTimeOut,
        parkingData.parkingLocationID
    ])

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
    }, [activeOffice, parkingData.reqDate, parkingData.reqTimeIn, parkingData.reqTimeOut])


    // removing the value for parking if the start/end time and date change
    useEffect(() => {
            setParkingLocation('')
            props.MEETING_DATA({
                ...parkingData,
                parkingLocationID: '',
                parkingID: ''
            });
    }, [parkingData.reqDate, parkingData.reqTimeIn, parkingData.reqTimeOut])
    // End UseEffect


    return (
        <MainWrapper className='container-fluid'>
            <img src={Squares} alt="" className='SquareImg' />
            <div className='container' ref={mainFocus}>
                <div className='formWrapper'>

                    <Milestone />

                    <div className='row formHeader'>
                        <div className='col mt-5'>
                            <h4>Book a parking slot</h4>
                            <p>Fill-out the required data to be able to proceed with the reservation.</p>
                        </div>
                    </div>

                    <div className='row formContent mt-4'>
                        {
                            ('parkingID' in errors) ?
                                <div className='col-sm-12 col-md-9'>
                                    <div className='alert alert-danger'>
                                {errors.parkingID[0]}
                                    </div>
                                </div>
                                : null
                        }
                        <div className='col-sm-12 col-md-12'>
                            <FormDate seats={parkingData} type={'user'} errors={errors} bookingType={'Parking'}/>
                        </div>

                        <div className='col-12 hrWrapper'>
                            <hr />
                        </div>

                        <div className='col-sm-12 col-md-12'>
                            <div className='row seatWrapper'>

                                <div className='col-sm-12 col-md-4 col-lg-5 mb-3'>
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

                                <div className='col-sm-12 col-md-4 col-lg-6 mb-3'>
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

                    <AvailableSeats 
                    slots={slotsData} 
                    parkingData={parkingData} 
                    parkingLocation={parkingLocation}
                    avLoading={avLoading}
                    />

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
            <div>
            {modal ? 
                (<div className='modal'>
                    <div className='modal__overlay' ></div>
                    <div className='modal__content'>
                        <div className='modal__content-wrap'>
                            <h3 className='modal__header'>You haven't book a seat yet.                        
                            </h3>
                            <div className='modal__text' >
                                Do you want to book a seat?
                            </div>
                            <div className='modal__btn'>
                                <button 
                                    className='modal__close'
                                    onClick={() => toggleModal('no')}
                                >
                                    No
                                </button>
                                <button 
                                    className='modal__confirm btn'
                                    onClick={() => toggleModal('yes')}
                                >
                                        Yes
                                </button>
                            </div>
                            <div className='modal__close-x'
                            onClick={() => toggleModal('')}>
                                <img src={Close} alt=''/>
                            </div>
                        </div>
                       
                    </div>
                </div>) : ""
            }       
            {modalReason ? 
                (<div className='modal'>
                    <div className='modal__overlay' 
                    ></div>
                    <div className='modal__content modal__content--reason'>
                        <div className='modal__content-wrap'>
                            <h3 className='modal__header'>Please state your reason<span className='asterisk'>*</span></h3>
                            <form className='modal__form'>
                                <textarea 
                                className='form-control'
                                placeholder='Type here...'
                                onChange={handleTextareaChange}
                                value={textareaValue}
                                rows={5}
                                maxLength={140}
                                />
                                <p className='text-end'>{textCount}/140</p>   
                            </form>
                            <div className='modal__btn'>
                                <button 
                                    className='modal__close'
                                    onClick={() => toggleModal('cancel')}
                                >Cancel</button>
                                <button 
                                    className='modal__confirm btn'
                                    onClick={() => toggleModal('proceed')}
                                    disabled={!textareaValue || submitStatus}>
                                {
                                    (submitStatus) ? <span className="spinner-border spinner-border-sm me-2"></span> : null
                                }
                                Proceed</button>
                            </div>
                        </div>
                       
                    </div>
                </div>) : ""
            }         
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
        _noSeatBooking: (data) => dispatch(
            _noSeatBooking(data)
        ),
        MEETING_DATA: (data) => dispatch({
            type: "SEAT_DATA",
            payload: data
        }),
        _saveParking: (data) => dispatch(
            _saveParking(data)
        ), 
        _validateParking: (data) => dispatch(
            _validateParking(data)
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
        PARKING_SEAT_DATA: (data) => dispatch({
            type: "PARKING_SEAT_DATA",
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

    .modal {
        width: 100vw;
        height: 100vh;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        position: fixed;
        display: block;
    
        &__btn {
            display: flex;
            justify-content: space-between;
            margin-top: 50px;
        }
    
        &__textarea {
            width: 484px;
            height: 126px;
            border: 1px solid #bdbdbd7d;
            border-radius: 4px;
            padding: 12px 14px;
            resize: none;
            // opacity: 0.5;
    
        }

        &__form {
            position: relative;
        }
    
        &__header {
            font-size: 20px;
            font-weight: bold;
            font-family: Arial;
            margin-bottom: 20px;
        }
    
        &__overlay {
            background: rgba(49,49,49,0.8);
            width: 100vw;
            height: 100vh;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            position: fixed;
        }
        
        &__content {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: #FFFFFF;
            padding: 41px 36px;
            border-radius: 8px;
            width: 555px;
            height: 245px;
            border: 1px solid #707070;

            &--reason {
                height: 345px;
            }
        }

        &__content-wrap {
            position: relative;
        }

        .text-end {
            position: absolute;
            bottom: 3px;
            right: 19px;
        }
    
        &__close {
            background: #FFFFFF;
            width: 128px;
            height: 45px;
            color: #464646;
            opacity: 1;
            border: 1px solid #7D7D7D;
            border-radius: 4px;
        }

        &__close-x {
            position: absolute;
            top: 0;
            right: 0;
            

            img {
                width: 19px;
                height: 19px;
            }

            &:hover {
                cursor: pointer;
            }
        }
    
        &__confirm {
            width: 124px;
            height: 45px;
            background: #D04A02;
            border-radius: 4px;
            // opacity: 1;
            border: 1px solid #C84702;
            color: #FFFFFF;
        }
    }

    .asterisk{
        color: ${Colors.grenadier};
    }

    @media only screen and (max-width: 600px) {
        .formWrapper{
            padding: 20px;
        }
        .modal__content{
            width: 100%;
            height: auto;
        }
    }
`
