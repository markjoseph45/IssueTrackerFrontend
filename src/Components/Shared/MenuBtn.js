import React, { useState } from 'react'
import SeatBlk from "./../../Utilities/Images/Homepage/SeatBlk.png";
import SeatWht from "./../../Utilities/Images/Homepage/SeatWht.png";
import MeetRoomBlk from "./../../Utilities/Images/Homepage/MeetRoomBlk.png";
import MeetRoomWht from "./../../Utilities/Images/Homepage/MeetRoomWht.png";
import CarBlk from "./../../Utilities/Images/Homepage/CarBlk.png";
import CarWht from "./../../Utilities/Images/Homepage/CarWht.png";
import Styled from "styled-components";
import Colors from "./../../Utilities/Styles/Colors";
import { useNavigate } from "react-router-dom";
import { connect } from 'react-redux';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { checkUserRole } from "../Security/AuthUser";


const MenuBtn = (props) => {

    const navigate = useNavigate();

    const { activeMenu } = props;

    const linkHandler = (type) => {
        switch (type) {
            case 'seat':
                return navigate('/user/seat_booking');
            case 'parking':
                return navigate('/user/parking_slot');
            default:
                return navigate('/user/meeting_room');
        }
    }

    const parkingHandler = () => {
        return (
            <button className={`btn menuBtn parking ${activeMenu === 'parking' ? 'active' : null}`}
                onClick={() => linkHandler('parking')}>
                <img src={`${activeMenu === 'parking' ? CarBlk : CarWht}`} alt="" className='me-2' />
                <span className='d-none d-md-inline'>Book a parking slot</span>
            </button>
        )
    }

    return (
        <MainWrapper className='row menuBtnWrapper'>
            <div className='col-12'>
                <button className={`btn menuBtn seat ${activeMenu === 'seat' ? 'active' : null}`}
                    onClick={() => linkHandler('seat')}>
                    <img src={`${activeMenu === 'seat' ? SeatBlk : SeatWht}`} alt="" className='me-2' />
                    <span className='d-none d-md-inline'>Book a seat</span>
                </button>
                <button className={`btn menuBtn meeting ${activeMenu === 'meeting' ? 'active' : null}`}
                    onClick={() => linkHandler('meeting')}>
                    <img src={`${activeMenu === 'meeting' ? MeetRoomBlk : MeetRoomWht}`} alt="" className='me-2' />
                    <span className='d-none d-md-inline'>Book a meeting room</span>
                </button>


                {
                    (checkUserRole([1, 4])) ? // Admin
                        parkingHandler()
                    :
                        null
                }


                {
                    (checkUserRole([1, 3])) ? // Admin
                        <div className="btn-group utilitiesWrapper">
                            <button className={`btn dropdown-toggle menuBtn ${activeMenu === 'utilities' ? 'active' : null}`} type="button" data-bs-toggle="dropdown">
                                <FontAwesomeIcon icon='gear' className='me-2 gearIcon' />
                                <span className='d-none d-md-inline'>Admin utilities</span>
                            </button>
                            <ul className="dropdown-menu">
                                <li className={(checkUserRole([1, 3])) ? 'd-block' : ''}><a className="dropdown-item" href="/admin/seat_booking">Admin Seat Booking</a></li>
                                {
                                    (checkUserRole([1])) ? 
                                        <React.Fragment>
                                            <li><a className="dropdown-item" href="/admin/seat_blocking">Seat Blocking</a></li>
                                            <li><a className="dropdown-item" href="/admin/seat_monitoring">Seat Monitoring</a></li>
                                            <li><a className="dropdown-item" href="/admin/meetingroom_monitoring">Meeting Room Monitoring</a></li>
                                            <li><a className="dropdown-item" href="/admin/parking_monitoring">Parking Monitoring</a></li>
                                            <li><a className="dropdown-item" href="/admin/seat_activation">Seat Activation/Deactivation</a></li>
                                            <li><a className="dropdown-item" href="/admin/meetingroom_activation">Meeting Room Activation/Deactivation</a></li>
                                            <li><a className="dropdown-item" href="/admin/parking_activation">Parking Slot Activation/Deactivation</a></li>
                                            <li><a className="dropdown-item" href="/admin/parking_reservation">Parking Reservation Access</a></li>
                                        </React.Fragment>
                                    : null
                                }
                            </ul>
                        </div>
                    :
                    null
                }
                
            </div>
        </MainWrapper>
    )
}


const mapStateToProps = (state, ownProps) => {
    return {
        activeMenu: state.shared.activeMenu,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        // ACTIVE_MENU: (data) => dispatch({
        //     type: "ACTIVE_MENU",
        //     payload: data
        // }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(MenuBtn)

const MainWrapper = Styled.div`
    .menuBtn{
        font-size: 18px;
        font-weight: 600;
        height: 68px;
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
            border-top-right-radius: ${ (checkUserRole([2])) ? '5px' : '0' };
            width: 294px;
        }
        &.parking{
            border-top-right-radius: ${ (checkUserRole([1])) ? '0' : (checkUserRole([4])) ? '5px' : '0' };
            width: 287px;
            border-right: 1px solid ${Colors.muted};
        }
        &.active{
            background: ${Colors.white};
            color: ${Colors.black};
            &:active {
                background: ${Colors.white};
                color: ${Colors.black};
            }
        }

        &:active {
            background: ${Colors.charlestonGreen};
            color: ${Colors.white};
        }
    }
    .utilitiesWrapper{
        button{
            border-top-right-radius: ${ (checkUserRole([1, 3])) ? '5px' : '0' };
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
