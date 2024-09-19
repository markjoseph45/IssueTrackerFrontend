import React, { useEffect, useState } from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import { connect } from 'react-redux';
import { _save,_saveParking } from "../../../Store/Actions/Admin/ActivationAction"
import { Alert, PopAlert, Button, AnimationTypes  } from 'appkit-react';

const ModalActivationCancel = ({props, activationType, modalCancel, setModalCancel}) => {

    const toggleModal = () => {
        setModalCancel(!modalCancel);
    };

    const cancelHandler = () => {
        window.location.reload(false);
    }

    if(modalCancel) {
        document.body.classList.add('active-modal')
        } else {
        document.body.classList.remove('active-modal')
        }

  return (
    <MainWrapper>
    {modalCancel && (
        <div className='modal'>
        <div className="modal__overlay"></div>
        <div className='modal__content'>
            <h3 className='modal__header'>{activationType} activation and deactivation cancellation</h3>
                      <p className='modal__text'>All fields will reset, are you sure you want to cancel the activation or deactivation of the selected {activationType.toLowerCase()}s?</p>
            <div className='modal__btn'>
                <button 
                    className='modal__close'
                    onClick={toggleModal}
                >
                    Go back
                </button>
                <button 
                    className='modal__confirm btn'
                    onClick={cancelHandler}
                >
                        Proceed
                </button>
            </div>
        </div>
    </div>
        )}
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

export default connect(mapStateToProps, mapDispatchToProps)(ModalActivationCancel)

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

    &__btn {
        display: flex;
        justify-content: space-between;
        margin-top: 65px;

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
        height: 284px;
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
    z-index: 10;
}

.alert__content {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: #22992E;
    border-radius: 8px;
    z-index: 10;
    width: 499px;
    height: 59px;
}

.a-alert-has-icon {
    color: #ffffff;
    background: #22992E;
    width: 499px;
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
    width: 499px!important;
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
