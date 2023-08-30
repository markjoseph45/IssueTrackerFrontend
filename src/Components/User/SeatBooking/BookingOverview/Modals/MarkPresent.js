import React, { useEffect, useState } from 'react'
import Styled from 'styled-components';
import { connect } from 'react-redux';
import Colors from "./../../../../../Utilities/Styles/Colors";
import { markAsPresent } from '../../../../../Store/Actions/User/OverviewActions';

const MarkPresent = (props) => {

    const { markPresent, markPresentData, timeDetails } = props;

    const [show, setShow] = useState(markPresent);
    const [submitStatus, setSubmitStatus] = useState(false)

    const hideModal = () => {
        props.MARK_PRESENT(false);
    }

    const submitHandler = () => {
        setSubmitStatus(true)
        console.log(markPresentData)
        props.markAsPresent(markPresentData)
        .then(res => {
            hideModal()
            setSubmitStatus(false)
            props.TIME_DETAILS({
                ...timeDetails,
                label: 'in',
                date: new Date(),
                location: 'My location'
            })
            props.showPresentAlert(true)
            props.reloadOverview(true)
            // window.location.reload()
        })
    }

    useEffect(() => {
        setShow(markPresent)
    }, [markPresent])

    return (
        <MainWrapper className={`modal fade ${show ? 'show d-block' : ''}`} id="exampleModal">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-body p-4">
                        <div className='bodyWrapper'>
                            <p className='fw-bold mb-2'>Are you sure you want to mark yourself present?</p>
                            <small>Marking yourself present will notify the system your current location and the log time of this action.</small>
                            <div className='btnWrapper mt-5'>
                                <button className='btn goBack' onClick={() => hideModal()}
                                    disabled={submitStatus}>
                                    Go back
                                </button>
                                <button className='btn confirm'
                                    onClick={() => submitHandler()}
                                    disabled={submitStatus}>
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
        markPresent: state.seat_booking_overview.markPresent,
        markPresentData: state.seats.markPresentData,
        timeDetails: state.seats.timeDetails,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        MARK_PRESENT: (data) => dispatch({
            type: "MARK_PRESENT",
            payload: data
        }),
        markAsPresent: (data) => dispatch(
            markAsPresent(data)
        ),
        TIME_DETAILS: (data) => dispatch({
            type: "TIME_DETAILS",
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