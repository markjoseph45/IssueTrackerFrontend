import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import Styled from "styled-components";
import Colors from "./../../../../../Utilities/Styles/Colors";
import { bookingCancellation } from '../../../../../Store/Actions/User/OverviewActions';


const CancelBooking = (props) => {

    const { cancelBooking, cancelData } = props;

    const [show, setShow] = useState(cancelBooking);
    const [submitStatus, setSubmitStatus] = useState(false)

    useEffect(() => {
        setShow(cancelBooking)
    }, [cancelBooking])

    const hideModal = () => {
        props.CANCEL_BOOKING(false);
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
        props.bookingCancellation(cancelData)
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
        <div className="modal-dialog">
            <div className="modal-content">
                <div className="modal-body p-4">
                    <div className='bodyWrapper'>
                        <p className='fw-bold mb-2'>Are you sure you want to cancel this booking?</p>
                        <textarea name="" id="" cols="30" rows="5" className='form-control shadow-none'
                              value={cancelData.reasonForCancel} 
                              onChange={(e) => changeHandler(e)}
                              onKeyUp={countChar}
                              maxLength={140}></textarea>
                        <p className='text-end'>{countChar()}/140</p>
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
        </div>
    </MainWrapper>
  )
}

const mapStateToProps = (state, ownProps) => {
    return {
        cancelBooking: state.seat_booking_overview.cancelBooking,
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
        bookingCancellation: (data) => dispatch(
            bookingCancellation(data)
        ),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(CancelBooking)


const MainWrapper = Styled.div`
    background-color: rgba(0, 0, 0, .5);
    padding: 20px;
    .bodyWrapper{
        textarea{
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
`