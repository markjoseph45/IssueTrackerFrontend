import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import Styled from "styled-components";
import Colors from "./../../../../../Utilities/Styles/Colors";


const CancelBooking = (props) => {

    const { cancelBooking } = props;

    const [show, setShow] = useState(cancelBooking);

    useEffect(() => {
        setShow(cancelBooking)
    }, [cancelBooking])

    const hideModal = () => {
        props.CANCEL_BOOKING(false);
    }

  return (
    <MainWrapper className={`modal fade ${show ? 'show d-block' : ''}`} id="exampleModal">
        <div className="modal-dialog">
            <div className="modal-content">
                <div className="modal-body p-4">
                    <div className='bodyWrapper'>
                        <p className='fw-bold mb-2'>Are you sure you want to cancel this booking?</p>
                        <textarea name="" id="" cols="30" rows="5" className='form-control shadow-none'></textarea>
                        <div className='btnWrapper mt-5'>
                            <button className='btn goBack' onClick={() => hideModal()}>
                                Cancel
                            </button>
                            <button className='btn confirm'>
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
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        CANCEL_BOOKING: (data) => dispatch({
            type: "CANCEL_BOOKING",
            payload: data
        }),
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