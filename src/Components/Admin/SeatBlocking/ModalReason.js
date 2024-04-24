import React, { useEffect, useState } from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import { connect } from 'react-redux';
import { _saveBlocking} from "../../../Store/Actions/Admin/SeatBlockingActions"
import { useNavigate } from "react-router-dom";

const ModalReason =  ( { props, modal, setModal}) => {
    const [textareaValue, setTextareaValue] = useState('')
    const [errors, setErrors] = useState({});
    // const [addedEmp, setAddedEmp] = useState([])
    const [submitStatus, setSubmitStatus] = useState(false)

    const {seatBlockingData, hasReserve} = props

    useEffect(() => {
        // if (errors.length) {
        //     toggleModal()

        //     console.log(errors)
        // }

        if (Object.keys(errors).length) {
            props.HAS_ERRORS(
                errors
            )
            toggleModal()
        }


        console.log(errors)
    }, [errors])
    
    const navigate = useNavigate();

    const handleTextareaChange = (e) => {
        setTextareaValue(e.target.value)
        props.SEAT_BLOCKING_DATA({
            ...seatBlockingData,
            blockingReason: e.target.value
        })
        
    }

    const isTextareaEmpty = textareaValue.trim() === '';
    const textCount = textareaValue.length

    const toggleModal = () => {
        setModal(!modal);
        if(modal) {
            setTextareaValue('')
        }
    };

    const submitHandler = () => {
        setSubmitStatus(true)
        // console.log(seatBlockingData)

        props._saveBlocking(seatBlockingData)
        .then(res => {
            if(res.data.passed === false) {
                setErrors(res.data.errors);
                setSubmitStatus(false)
                if (res.data.duplicate){
                    alert('Sorry but a blocking request with the selected seats has already been saved previously, please refresh page.')
                    return window.location.reload();
                }
            } else {
                setErrors({});
                return navigate(`/admin/seat_blocking/overview/${res.data.seat_blocking_id}`)
            }
        })
    }

    if(modal) {
    document.body.classList.add('active-modal')
    } else {
    document.body.classList.remove('active-modal')
    }

  return (
    <MainWrapper>

    {modal && (
        <div className='modal'>
            <div className="modal__overlay"></div>
            <div className='modal__content'>
                <h3 className='modal__header'>Confirm seat blocking</h3>
                {(hasReserve) ? 
                (<p className='modal__text'>Previous reservation will be cancelled. Are you sure you want to proceed? Kindly enter your reason for blocking the seat.<span className='asterisk'>*</span></p>) 
                : 
                (<p className='modal__text'>Are you sure you want to proceed? Kindly enter your reason for blocking the seat.<span className='asterisk'>*</span></p>)}

                <div>
                <form className='modal__form'>
                    <textarea 
                    className='modal__textarea'
                    placeholder='Type here...'
                    onChange={handleTextareaChange}
                    value={textareaValue}
                    maxLength={140}
                    />
                    <p className='text-end'>{textCount}/140</p>   
                    
                </form>
                </div>
                <div className='modal__btn'>
                    <button 
                        className='modal__close'
                        onClick={toggleModal}>
                            Go back
                    </button>
                    <button 
                        className='modal__confirm btn'
                        onClick={submitHandler}
                        disabled={isTextareaEmpty || submitStatus}
                    >
                        {(submitStatus) ? <span className="spinner-border spinner-border-sm me-2"></span> : null}
                        Confirm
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
        seatBlockingData: state.admin_seatblocking.seatBlockingData,
        hasReserve: state.admin_seatblocking.hasReserve,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _saveBlocking: (data) => dispatch(
            _saveBlocking(data)
        ),
        SEAT_BLOCKING_DATA: (data) => dispatch({
            type: "SEAT_BLOCKING_DATA",
            payload: data
        }),
        HAS_RESERVE: (data) => dispatch({
            type: "HAS_RESERVE",
            payload: data
        }),
        HAS_ERRORS: (data) => dispatch({
            type: "HAS_ERRORS",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ModalReason)

const MainWrapper = Styled.div`
body.active-modal {
    overflow-y: hidden;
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
        width: 580px;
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

.asterisk{
    color: ${Colors.grenadier};
}
`
 
