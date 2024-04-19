import React from 'react';
import Styled from "styled-components";
import Colors from "./../../Utilities/Styles/Colors";
import moment from "moment";
import { connect } from 'react-redux';

const TimeDetails = (props) => {

    const { timeDetails, timeConfirmation } = props;

    return (

        <MainWrapper className="row m-0 mb-3">
            <div className='DateTimeDetails'>
                <div className='row mb-2'>
                    <h4>{timeConfirmation} confirmation details</h4>
                </div>
                <div className="mb-1 row">
                    <div className='col'>
                        <span>Date and time</span>
                        <span className='m-3'>:</span>
                        <strong>{moment(timeDetails.date).format('DD MMM YYYY hh:mm:ss A')}</strong>
                    </div>
                </div>
                {/* <div className="mb-3 row">
                    <div className='col'>
                        <span>Location</span>
                        <span className='m-3'>:</span>
                        <strong>{timeDetails.location}</strong>
                    </div>
                </div> */}
            </div>
        </MainWrapper>
    )
}


const mapStateToProps = (state, ownProps) => {
    return {
        timeDetails: state.seats.timeDetails,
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

export default connect(mapStateToProps, mapDispatchToProps)(TimeDetails)

const MainWrapper = Styled.div`
    .DateTimeDetails{
        background: ${Colors.whiteSmoke};
        border: 1px solid ${Colors.gray};
        border-radius: 6px;
        padding: 1rem 10px .1rem 2rem;
    }
    h4{
        font-size: 18px;
        font-weight: bold;
    }
`