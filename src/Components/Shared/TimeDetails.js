import React from 'react';
import Styled from "styled-components";
import Colors from "./../../Utilities/Styles/Colors";

const TimeDetails = () => {
    return (

        <MainWrapper className="row mb-3">
            <div className='col-md-8 m-auto'>
                <div className='DateTimeDetails'>
                    <div className='row mb-2'>
                        <h4>Time in confirmation details</h4>
                    </div>
                    <div className="mb-1 row">
                        <div className='col-sm-2'>
                            <span>Date and time</span>
                        </div>
                        <div className="col-sm-10">
                            <span className='me-3'>:</span>
                            <strong> 26 May 2023, 06:50:04 AM</strong>
                        </div>
                    </div>
                    <div className="mb-3 row">
                        <div className='col-sm-2'>
                            <span>Location</span>
                        </div>
                        <div className="col-sm-10">
                            <span className='me-3'>:</span>
                            <strong> Paseo de Roxas, Makati City</strong>
                        </div>
                    </div>
                </div>
            </div>
        </MainWrapper>
    )
}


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

export default TimeDetails