import React, { useEffect, useState } from 'react'
import Styled from 'styled-components';
import { connect } from 'react-redux';
import Colors from "./../../../../../Utilities/Styles/Colors";

const MarkPresent = (props) => {

    const { markPresent } = props;

    const [show, setShow] = useState(markPresent);

    useEffect(() => {
        setShow(markPresent)
    }, [markPresent])

    const hideModal = () => {
        props.MARK_PRESENT(false);
    }

    return (
        <MainWrapper className={`modal fade ${show ? 'show d-block' : ''}`} id="exampleModal">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-body p-4">
                        <div className='bodyWrapper'>
                            <p className='fw-bold mb-2'>Are you sure you want to mark yourself present?</p>
                            <small>Marking yourself present will notify the system your current location and the log time of this action.</small>
                            <div className='btnWrapper mt-5'>
                                <button className='btn goBack' onClick={() => hideModal()}>
                                    Go back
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
        markPresent: state.seat_booking_overview.markPresent,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        MARK_PRESENT: (data) => dispatch({
            type: "MARK_PRESENT",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(MarkPresent)


const MainWrapper = Styled.div`
    background-color: rgba(0, 0, 0, .5);
    padding: 20px;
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