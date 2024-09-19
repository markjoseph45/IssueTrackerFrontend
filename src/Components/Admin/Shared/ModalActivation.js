import React, { useEffect, useState } from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import { connect } from 'react-redux';
import { _save,_saveParking } from "../../../Store/Actions/Admin/ActivationAction"
import { Alert, PopAlert, Button, AnimationTypes  } from 'appkit-react';


const ModalActivation =  ( { props, activationType, modal, setModal }) => {

    const [errors, setErrors] = useState({});
    const [textareaValue, setTextareaValue] = useState('')
    const [showAlert, setShowAlert] = useState(false)
    const [submitStatus, setSubmitStatus] = useState(false)
    const { toActivate } = props

    const handleTextareaChange = (e) => {
        setTextareaValue(e.target.value)
    }

    const isTextareaEmpty = textareaValue.trim() === '';
    const textCount = textareaValue.length

    const toggleModal = () => {
        setTextareaValue('')
        setModal(!modal);
    };

    const submitHandler =   () => {
        setSubmitStatus(true)
        props.ACTIVATION_TOACTIVATE({
            ...toActivate, 
            remarks: textareaValue
        })
    }

    useEffect(() => {
        if (activationType === "Seat" && toActivate.remarks !== 'default') {
            props._save(toActivate)
            .then(res => {
                if(res.data.passed === false) {
                    setErrors(res.data.errors);
                } else {
                    
                    setErrors({});
                    setModal(!modal);
                    handleAlert()
                }
            })
        } else if (activationType === "Parking slot" && toActivate.remarks !== 'default') {
            props._saveParking(toActivate)
            .then(res => {
                if(res.data.passed === false) {
                    setErrors(res.data.errors);
                } else {
                    setErrors({});
                    setModal(!modal);
                    handleAlert()
                }
            })
        } else if (activationType === "Meeting room" && toActivate.remarks !== 'default'){
            props._saveMeetingRoom(toActivate)
            .then(res => {
                if(res.data.passed === false) {
                    setErrors(res.data.errors);
                } else {
                    setErrors({});
                    setModal(!modal);
                    handleAlert()
                }
            })
        }
    }, [toActivate.remarks])


    if(modal) {
    document.body.classList.add('active-modal')
    } else {
    document.body.classList.remove('active-modal')
    }

    // Alert
    const handleAlert = () => {
        setShowAlert(true)
        setTimeout(() => {
            setShowAlert(false)
            window.location.reload(false);
        }, 5000)
    }

    const statusHandlerTxt = (activationType) => {
        switch (activationType) {
            case 'Meeting room':
                return 'meeting rooms'
            default:
                return activationType.toLowerCase()
        }
    }

    return (
    <MainWrapper>
        {modal && (
        <div className='modal'>
        <div className="modal__overlay"></div>
        <div className='modal__content'>
            <h3 className='modal__header'>{activationType} activation and deactivation confirmation</h3>
            <p className='modal__text'>Are you sure you want to proceed on activating or deactivating the {activationType.toLowerCase()}s? Please indicate the reason for changing the status of the {activationType.toLowerCase()}. <span className='asterisk'>*</span></p>
            <div>
            <form className='modal__form'>
                <textarea 
                className='modal__textarea'
                placeholder='Type here...'
                onChange={handleTextareaChange}
                value={textareaValue}
                maxLength={240}
                />   
                 <p className='text-end'>{textCount}/240</p>
            </form>
            </div>
            <div className='modal__btn'>
                <button 
                    className='modal__close'
                    onClick={toggleModal}
                >
                    Go back
                </button>
                <button 
                    className='modal__confirm btn'
                    onClick={submitHandler}
                    disabled={isTextareaEmpty || submitStatus }
                >
                {(submitStatus) ? <span className="spinner-border spinner-border-sm me-2"></span> : null}
                        Proceed
                </button>
            </div>
        </div>
    </div>
        )}

        { showAlert &&
        <div className='alert'>
        <div className='alert__overlay'></div>
        <div className='alert__content'>
            <Alert
                className="a-example-alert"
                duration={5}
                message={`You have successfully changed the status of the ${statusHandlerTxt(activationType)}.`}
                icon={<span className="appkiticon icon-circle-checkmark-fill" style={{fontSize: "22px"}}></span>}
            />  
        </div>
    </div>
    }
    </MainWrapper>
    )
}

const mapStateToProps = (state, ownProps) => {
    return {
        // seatBlockingData: state.admin_seatblocking.seatBlockingData,
        toActivate: state.activation.toActivate
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _save: (data) => dispatch(
            _save(data)
        ),
        ACTIVATION_TOACTIVATE: (data) => dispatch({
            type: "ACTIVATION_TOACTIVATE",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ModalActivation)

const MainWrapper = Styled.div`
// body.active-modal {
//     overflow-y: hidden;
// }


.modal {
    width: 100vw;
    height: 100vh;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    position: fixed;
    display: block;
    z-index: 10;

    &__btn {
        display: flex;
        justify-content: space-between;
        margin-top: 25px;
    }

    &__textarea {
        width: 100%;
        // width: 498px;
        height: 150px;
        border: 1px solid #bdbdbd7d;
        border-radius: 4px;
        padding: 12px 14px;
        resize: none;
        // opacity: 0.5;

    }

    &__header {
        font-size: 20px;
        font-weight: bold;
        font-family: Arial;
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
        padding: 46px;
        border-radius: 8px;
        width: 620px;
        height: 418px;
        border: 1px solid #707070;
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

    &__confirm {
        width: 124px;
        height: 45px;
        background: #D04A02;
        border-radius: 4px;
        // opacity: 1;
        border: 1px solid #C84702;
        color: #FFFFFF;
    }

    &__form {
        position: relative;
    }

    .text-end {
        position: absolute;
        bottom: 3px;
        right: 19px;
    }
}

.alert {
    width: 100vw;
    height: 100vh;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    position: fixed;
    display: block;
    z-index: 10;
}

.alert__overlay {
    background: rgba(49,49,49,0.8);
    width: 100vw;
    height: 100vh;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    position: fixed;
    z-index: 2;
}

.alert__content {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: #22992E;
    border-radius: 8px;
    z-index: 2;
    width: 550px;
    height: 59px;
}

.a-alert-has-icon {
    color: #ffffff;
    background: #22992E;
    width: 550px;
    height: 59px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.a-alert-icon-wrapper {
    margin-right: 22px;
}

.a-alert-text-content {
    color: #ffffff;
    font-size: 16px;
}

.a-alert-wrapper {
    width: 550px!important;
    height: 59px;
    display: inline-block!important;
}

.a-countdown-wrapper {
    display: none!important;
}

.asterisk{
    color: ${Colors.grenadier};
}
`
