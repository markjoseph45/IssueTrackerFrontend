import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Styled from 'styled-components';
import Seat from "./../../Utilities/Images/Homepage/SeatBlk.png";
import Colors from "./../../Utilities/Styles/Colors";

const FloatingNotification = () => {

    const [seatNotif, setSeatNotif] = useState(true);

    const seatNotifHandler = () => {
        setSeatNotif(!seatNotif);
    }

  return (
    <MainWrapper>
        <div className="dropdown">

            <span className='dot'></span>
            <button className="btn dropdownButton" data-bs-toggle="dropdown">
                  <FontAwesomeIcon icon='bell' className='' />
            </button>

            <div className="dropdown-menu dropdownMenuWrapper" onClick={(e) => e.stopPropagation()}>

                <div className='row m-0 p-2 titleWrapper'>
                    <div className='col'>
                        <h5 className='title'>Booking transaction</h5>
                    </div>
                </div>

                <div className='row m-0 ps-4 pe-4'>
                    <div className='row m-0 p-0'>
                        <div className='accordionWrapper mb-3'>
                              <div className=''>
                                  <img src={Seat} alt='' />
                                  <span className='ms-2 fw-bold'>Seat</span>
                              </div>
                              <div className='hrWrapper'>
                                  <hr />
                              </div>
                              <div className='arrowWrapper'>
                                  <FontAwesomeIcon icon='chevron-up' onClick={() => seatNotifHandler()} />
                              </div>
                        </div>
                    </div>
                </div>

                {
                    seatNotif ?

                        <div className='seatContainer'>
                            <div className='row m-0 ps-4 pe-4'>
                                <div className='row m-0 p-3 detailsWrapper alertWarning'>
                                    <div className='col-1 p-0'>
                                        <FontAwesomeIcon icon='triangle-exclamation' className='exclamationIcon' />
                                    </div>
                                    <div className='col'>
                                        Booking will be automatically cancelled in <strong>4:45:08</strong>
                                    </div>
                                </div>
                            </div>
                            <div className='row m-0 p-4'>
                                <div className='col p-3 detailsWrapper'>
                                    <div className='mb-3'>
                                        <span className='d-block'>Date</span>
                                        <strong>May 26, 2023</strong>
                                    </div>
                                    <div className='mb-3'>
                                        <span className='d-block'>Reservation booking number</span>
                                        <strong>IUYRIUYRWRH</strong>
                                    </div>
                                    <div className='row'>
                                        <div className='col'>
                                            <span className='d-block'>Start time</span>
                                            <strong>07:54 AN</strong>
                                        </div>
                                        <div className='col'>
                                            <span className='d-block'>End time</span>
                                            <strong>07:54 PM</strong>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    : null
                }

            </div>
        </div>
    </MainWrapper>
  )
}

export default FloatingNotification

const MainWrapper = Styled.div`
    position: fixed;
    right: 30px;
    bottom: 30px;
    .dot {
        height: 15px;
        width: 15px;
        background-color: ${Colors.grenadier};
        border-radius: 50%;
        display: inline-block;
        position: absolute;
        right: -8px;
        top: -8px;
    }
    .dropdown-toggle::after {
        display: none !important; 
    }
    .dropdownButton{
        background: ${Colors.grenadier};
        color: ${Colors.white};
        border-radius: 50%;
        border: 1px solid ${Colors.grenadier};
        padding: 7px 15px;
        font-size: 25px;
        &:focus{
            background: ${Colors.grenadier};
            color: ${Colors.white};
        }
    }
    .dropdownMenuWrapper{
        min-width: 21rem;
        .titleWrapper{
            .title{
                font-weight: bold;
                font-size: 1.2rem;
            }
        }
        .detailsWrapper{
            border: 1px solid ${Colors.cottonSeed};
            border-radius: 10px;
        }
        .alertWarning{
            background: ${Colors.dawnPink};
            border: 1px solid ${Colors.darkPastelRed};
            .exclamationIcon{
                color: ${Colors.darkPastelRed};
                font-size: 20px;
            }
            strong{
                color: ${Colors.darkPastelRed};
            }
        }
        .accordionWrapper{
            display: flex;
            justify-content: space-between;
            align-items: center;
            .hrWrapper{
                width: 60%;
                hr{
                    border-top: 3px solid ${Colors.gray};
                }
            }
            .arrowWrapper{
                .arrowUpDown{
                    background: ${Colors.blackCow};
                    color: ${Colors.white};
                    border-radius: 50%;
                    padding: 3px;
                    &:hover{
                        cursor: pointer;
                    }
                }
            }
        }
    }
`