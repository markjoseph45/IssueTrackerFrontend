import React, { useState } from 'react'
import SeatBlk from "./../../Utilities/Images/Homepage/SeatBlk.png";
import SeatWht from "./../../Utilities/Images/Homepage/SeatWht.png";
import MeetRoomBlk from "./../../Utilities/Images/Homepage/MeetRoomBlk.png";
import MeetRoomWht from "./../../Utilities/Images/Homepage/MeetRoomWht.png";
import CarBlk from "./../../Utilities/Images/Homepage/CarBlk.png";
import CarWht from "./../../Utilities/Images/Homepage/CarWht.png";
import Styled from "styled-components";
import Colors from "./../../Utilities/Styles/Colors";


const MenuBtn = () => {

    const [activeMenu, setActiveMenu] = useState('parking');

    return (
            <MainWrapper className='row menuBtnWrapper'>
                <div className='col-12'>
                    <button className={`btn menuBtn seat ${activeMenu === 'seat' ? 'active' : null}`}>
                        <img src={`${activeMenu === 'seat' ? SeatBlk : SeatWht}`} alt="" className='me-2' />
                        <span className='d-none d-md-inline'>Book a seat</span>
                    </button>
                    <button className={`btn menuBtn meeting ${activeMenu === 'meeting' ? 'active' : null}`}>
                        <img src={`${activeMenu === 'meeting' ? MeetRoomBlk : MeetRoomWht}`} alt="" className='me-2' />
                        <span className='d-none d-md-inline'>Meeting room</span>
                    </button>
                    <button className={`btn menuBtn parking ${activeMenu === 'parking' ? 'active' : null}`}>
                        <img src={`${activeMenu === 'parking' ? CarBlk : CarWht}`} alt="" className='me-2' />
                        <span className='d-none d-md-inline'>Book a parking slot</span>
                    </button>
                </div>
            </MainWrapper>
    )
}

const MainWrapper = Styled.div`
    .menuBtn{
        font-size: 15px;
        font-weight: 600;
        height: 50px;
        padding-left: 30px;
        padding-right: 30px;
        background: ${Colors.charlestonGreen};
        border: ${Colors.charlestonGreen};
        color: ${Colors.white};
        border-radius: 0;
        &.seat{
            border-top-left-radius: 25px;
        }
        &.meeting{
            border-left: 1px solid ${Colors.muted};
            border-right: 1px solid ${Colors.muted};
        }
        &.parking{
            border-top-right-radius: 25px;
        }
        &.active{
            background: ${Colors.white};
            color: ${Colors.black};
        }
    }
`

export default MenuBtn