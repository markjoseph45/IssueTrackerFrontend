import React from 'react'
import Styled from "styled-components";
import Colors from "./../../Utilities/Styles/Colors";

const CurvedTitle = () => {
    return (
        <React.Fragment>
            <OverviewTitleWrapper className='container-fluid'>
                <div className='container'>
                    <div className='BookingBanner'>
                        <h3 className='m-0'>Booking overview</h3>
                    </div>
                </div>
            </OverviewTitleWrapper>
            <CurvedWrapper className='container-fluid'>
            </CurvedWrapper>
        </React.Fragment>
    )
}

const CurvedWrapper = Styled.div`
    position: relative;
    overflow: hidden;
    height: 100px;
    margin-bottom: 3rem;

    &:before{
        border-radius: 100%;
        position: absolute;
        background: ${Colors.grenadier};
        right: -400px;
        left: -400px;
        top: -200px;
        content: '';
        bottom: 0;
    }

    @media only screen and (max-width: 600px) {
        height: 20px;
        margin-bottom: 1rem;
    }
`

const OverviewTitleWrapper = Styled.div`
    background: ${Colors.grenadier};
    padding-top: 3rem;
    h3{
        font-size: 2rem;
        font-weight: 700;
        color: ${Colors.white};
    }
    @media only screen and (max-width: 600px) {
        padding-top: 1rem;
    }
`

export default CurvedTitle