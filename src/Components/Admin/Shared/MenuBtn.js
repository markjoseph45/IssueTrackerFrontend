import React, { useState } from 'react'
import SeatBlk from "./../../../Utilities/Images/Homepage/SeatBlk.png";
import SeatWht from "./../../../Utilities/Images/Homepage/SeatWht.png";
import MeetRoomBlk from "./../../../Utilities/Images/Homepage/MeetRoomBlk.png";
import MeetRoomWht from "./../../../Utilities/Images/Homepage/MeetRoomWht.png";
import CarBlk from "./../../../Utilities/Images/Homepage/CarBlk.png";
import CarWht from "./../../../Utilities/Images/Homepage/CarWht.png";
import Styled from "styled-components";
import Colors from "./../../../Utilities/Styles/Colors";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


const MenuBtn = () => {

    const [activeMenu, setActiveMenu] = useState('utilities');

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
                <div className="btn-group utilitiesWrapper">
                    <button className={`btn dropdown-toggle menuBtn ${activeMenu === 'utilities' ? 'active' : null}`} type="button" data-bs-toggle="dropdown">
                        <FontAwesomeIcon icon='gear' className='me-2 gearIcon' />
                        <span className='d-none d-md-inline'>Admin utilities</span>
                    </button>
                    <ul className="dropdown-menu">
                        <li><a className="dropdown-item" href="/admin/seat_booking">Admin seat booking</a></li>
                        <li><a className="dropdown-item" href="/admin/seat_blocking">Seat blocking</a></li>
                        <li><a className="dropdown-item" href="/admin/seat_monitoring">Seat monitoring</a></li>     
                        <li><a className="dropdown-item" href="/admin/meetingroom_monitoring">Meeting room monitoring</a></li>
                        <li><a className="dropdown-item" href="/admin/parking_monitoring">Parking monitoring</a></li>
                        <li><a className="dropdown-item" href="/admin/seat_activation">Seat Activation/Deactivation</a></li>
                        <li><a className="dropdown-item" href="/admin/meetingroom_activation">Meeting Room Activation/Deactivation</a></li>
                        <li><a className="dropdown-item" href="/admin/parking_activation">Parking Slot Activation/Deactivation</a></li>
                        <li><a className="dropdown-item" href="/admin/parking_reservation">Parking Reservation Access</a></li>
                    </ul>
                </div>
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
            border-top-left-radius: 5px;
            width: 198px;
        }
        &.meeting{
            border-left: 1px solid ${Colors.muted};
            border-right: 1px solid ${Colors.muted};
            width: 294px;
        }
        &.parking{
            border-right: 1px solid ${Colors.muted};
            width: 287px;
        }
        &.active{
            background: ${Colors.white};
            color: ${Colors.black};
        }
    }
    .utilitiesWrapper{
        button{
            border-top-right-radius: 5px;
            &:focus{
                background: ${Colors.charlestonGreen};
                color: ${Colors.white};
            }
            &.active{
                background: ${Colors.white};
                color: ${Colors.black};
                &:focus{
                    background: ${Colors.white};
                    color: ${Colors.black};
                }
            }
            .gearIcon{
                font-size: 20px;
            }
        }
    }
`

export default MenuBtn