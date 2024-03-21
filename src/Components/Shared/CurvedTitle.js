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
            <CurvedWrapper className='container-fluid mb-5'>
            </CurvedWrapper>
        </React.Fragment>
    )
}

const CurvedWrapper = Styled.div`
    position: relative;
    overflow: hidden;
    height: 100px;
    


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
`

const OverviewTitleWrapper = Styled.div`
    background: ${Colors.grenadier};
    padding-top: 3rem;
    h3{
        font-size: 2rem;
        font-weight: 700;
        color: ${Colors.white};
    }
`

export default CurvedTitle