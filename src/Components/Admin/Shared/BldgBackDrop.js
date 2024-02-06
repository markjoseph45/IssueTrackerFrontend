import React from 'react';
import Styled from "styled-components";
import Bldg from "./../../../Utilities/Images/Homepage/Bldg1.png";
import Colors from "./../../../Utilities/Styles/Colors";
import MenuBtn from "./MenuBtn";
import OfficeLocation from "./../../Shared/OfficeLocation";


const BldgBackdrop = (props) => {

    const { booking_type } = props;
    
    return (
        <MainWrapper className='container-fluid'>
            <div className='container'>
                <div className='row labelWrapper'>
                    <div className='col-12'>
                        <span className='makeReservation'>Make a reservation</span>
                    </div>
                </div>

                <MenuBtn />
                <OfficeLocation type='admin' booking_type={booking_type} />

            </div>
        </MainWrapper>
    )
}

const MainWrapper = Styled.div`
    height: 25rem;
    background-image: url(${Bldg});
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    .labelWrapper{
        padding-top: 10rem;
        padding-bottom: 5rem;
        .makeReservation{
            font-family: Georgia, Regular, Times;
            font-size: 30px;
            border-radius: 5px;
            background: ${Colors.white};
            padding: 1rem;
        }
    }
    .menuBtnWrapper{
        .menuBtn{
            font-size: 15px;
            font-weight: 600;
            padding: 15px 30px;
        }
    }
`

export default BldgBackdrop