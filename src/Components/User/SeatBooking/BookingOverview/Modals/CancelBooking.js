import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import Styled from "styled-components";
import Colors from "./../../../../../Utilities/Styles/Colors";
import { _bookingCancellation } from '../../../../../Store/Actions/User/OverviewActions';


const CancelBooking = (props) => {

    const { cancelBooking, cancelData } = props;

    const [show, setShow] = useState(cancelBooking);
    const [submitStatus, setSubmitStatus] = useState(false)

    useEffect(() => {
        setShow(cancelBooking)
    }, [cancelBooking])

    const hideModal = () => {
""
        props.CANCEL_BOOKING(false);
        props.CANCEL_DATA({
            ...cancelData,
            reasonForCancel: ""
        })
    }

    const changeHandler = (e) => {
        props.CANCEL_DATA({
            ...cancelData,
            reasonForCancel: e.target.value
        })
    }

    const countChar = () => {
        let charLength = cancelData.reasonForCancel.length;
        return charLength ?? 0;
    }

    const submitCancel = () => {
        setSubmitStatus(true)
        props._bookingCancellation(cancelData)
        .then(res => {
            hideModal()
            setSubmitStatus(false)
            props.showCancelAlert(true)
            props.reloadOverview(true)
            // window.location.reload()
        })
    }
    

  return (
    <MainWrapper className={`modal fade ${show ? 'show d-block' : ''}`} id="exampleModal">
        <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
                <div className="modal-body">
                    <div className='bodyWrapper'>
                        <p className='fw-bold mb-2'>Are you sure you want to cancel this booking?
                        <span className='asterisk'>*</span></p>
                        <textarea cols={3} rows="5" className='form-control shadow-none'
                              value={cancelData.reasonForCancel} 
                              onChange={(e) => changeHandler(e)}
                              onKeyUp={countChar}
                              maxLength={140}></textarea>
                        <p className='text-end'>{countChar()}/140</p>
                    </div>
                    <div className='btnWrapper mt-5'>
                            <button className='btn goBack' onClick={() => hideModal()}
                                  disabled={submitStatus}>
                                Cancel
                            </button>
                            <button className='btn confirm'
                                  onClick={() => submitCancel()}
                                  disabled={submitStatus || !cancelData.reasonForCancel}>
                                  {
                                      (submitStatus) ? <span className="spinner-border spinner-border-sm me-2"></span> : null
                                  }
                                Confirm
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
        cancelBooking: state.shared.cancelBooking,
        cancelData: state.seats.cancelData,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        CANCEL_BOOKING: (data) => dispatch({
            type: "CANCEL_BOOKING",
            payload: data
        }),
        CANCEL_DATA: (data) => dispatch({
            type: "CANCEL_DATA",
            payload: data
        }),
        _bookingCancellation: (data) => dispatch(
            _bookingCancellation(data)
        ),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(CancelBooking)


const MainWrapper = Styled.div`
    z-index: 9999;
    background-color: rgba(0, 0, 0, .5);
    padding: 20px;
    

    /* .modal-dialog {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) !important;
    }

    .modal-content {
        width: 556px;
        height: 354px;
        padding: 20px;
    } */
    .modal-body{
        padding: 30px;
    }
    .bodyWrapper{
        position: relative;

        textarea{
            /* resize: none;
            width: 484px;
            height: 126px; */

            &:focus{
                border: 1px solid ${Colors.gray};
            }
        }
    }
    .btnWrapper{
        display: flex;
        justify-content: space-between;
        .goBack{
            width: 100px;
            border: 1px solid ${Colors.mediumGrey};
            border-radius: 4px;
        }
        .confirm{
            width: 110px;
            background: ${Colors.grenadier};
            border: 1px solid ${Colors.grenadier};
            border-radius: 4px;
            color: ${Colors.white};
        }
    }

    .text-end {
        position: absolute;
        bottom: 0;
        right: 0;
        margin: 0 30px 15px 0;
        color: ${Colors.muted}
    }

    .asterisk{
        color: ${Colors.grenadier};
    }
`