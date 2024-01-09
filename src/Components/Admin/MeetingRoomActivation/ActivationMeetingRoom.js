import React from 'react';
import Styled from "styled-components";
import Colors from "../../../Utilities/Styles/Colors";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import FloorImg from "./../../../Utilities/Images/Floor Plan/29th floor Rev 12122022.jpg";
import { Switch } from 'appkit-react';

const ActivationSeats = () => {

    const trHandler = () => {
        return (
            Array.from(Array(10), (e, i) => {
                return (
                    <tr key={i}>
                        <td>
                            <div className="form-check form-check-inline checkboxIcon">
                                <input className="form-check-input" type="checkbox" id="inlineCheckbox1" value="option1" />
                            </div>
                        </td>
                        <td>Damian Room</td>
                        <td>
                            Lorem ipsum dolor sit amet, con ...
                        </td>
                        <td>
                            <Switch
                                defaultChecked
                                onText="Activated  "
                                offText="Deactivate"
                            />
                        </td>
                    </tr>
                )
            })
        )
    }


    return (
        <MainWrapper className='row mt-4'>
            <div className='col-12 tableTitle'>
                <h3>Select meeting rooms you want to activate and deactivate</h3>
            </div>
            <div className='col-12 mb-3'>
                <div className='row'>
                    <div className='col-sm-12 col-md-7'>
                        <div className='row'>
                            <div className='col-sm-12 col-md-6 searchWrapper'>
                                <div className="input-group">
                                    <span className="input-group-text" >
                                        <FontAwesomeIcon icon='search' />
                                    </span>
                                    <input type="text" className="form-control" placeholder="Search for meeting room" />
                                </div>
                            </div>
                            <div className='col-sm-12 col-md-6 text-end activateMeetingRoomWrapper'>
                                <button className='btn me-2'>
                                    Set to activate
                                </button>
                                <button className='btn'>
                                    Set to deactivate
                                </button>
                            </div>   

                        </div>
                    </div>
                </div>
            </div>
            <div className='col tableWrapper'>
                <div className='table-responsive'>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>
                                    <div className="form-check form-check-inline checkboxIcon">
                                        <input className="form-check-input" type="checkbox" id="inlineCheckbox1" value="option1" />
                                    </div>
                                </th>
                                <th><span>Seat number</span></th>
                                <th>Remarks</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {trHandler()}
                        </tbody>
                    </table>
                </div>
                <div className='row'>
                    <div className='col showingPageDisplay'>
                        <p>Showing 1 to 10</p>
                    </div>
                    <div className='col paginationWrapper'>
                        <nav aria-label="Page navigation example">
                            <ul className="pagination justify-content-end">
                                <li className="page-item me-3">
                                    <a className="page-link disabled arrowsLink" href="test.html" aria-label="Previous">
                                        <FontAwesomeIcon icon="chevron-left" />
                                    </a>
                                </li>
                                <li className="page-item active"><a className="page-link" href="test.html">1</a></li>
                                <li className="page-item"><a className="page-link" href="test.html">2</a></li>
                                <li className="page-item"><a className="page-link" href="test.html">3</a></li>
                                <li className="page-item ms-3">
                                    <a className="page-link arrowsLink" href="test.html" aria-label="Next">
                                        <FontAwesomeIcon icon="chevron-right" />
                                    </a>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </div>
            <div className='col-sm-12 col-md-5'>
                <div className='floorWrapper'>
                    <img src={FloorImg} alt="" />
                </div>
                <div className='floorName'>
                    <p>29 Floor Segment 1</p>
                </div>
            </div>
        </MainWrapper>        
        )

}

const MainWrapper = Styled.div`
    .tableTitle{
        h3{
            font-size: 26px;
            font-weight: 600;
        }
    }

    .searchWrapper{
        .input-group{
            height: 45px;
            .input-group-text{
                background: transparent;
                border: 1px solid ${Colors.cottonSeed};
            }
        }
        .form-control{
            border: 1px solid ${Colors.cottonSeed};
            border-left: none !important;
            &:focus{
                box-shadow: none;
                outline: none;
            }
        }
    }

    .activateMeetingRoomWrapper{
        button{
            height: 45px;
            background: ${Colors.grenadier};
            color: ${Colors.white};
            border-radius: 4px;
        }
    }

    .floorWrapper{
        img{
            width: 100%;
            height: 460px;
        }
    }

    .floorName{
        p{
            font-size: 18px;
            font-weight: 600;
            text-align: center;
        }
    }

    .tableWrapper{
        table{
            
            thead{
                th{
                    background: ${Colors.porcelain};
                    font-weight: 600;
                    vertical-align: middle;
                }
            }
            tbody{
                tr{
                    td{
                        vertical-align: middle;
                    }
                }
            }

            .checkboxIcon{
                margin: 10px 0 0 15px;

                input{
                    border-color: ${Colors.mediumGrey};
                    &:checked{
                        background-color: ${Colors.grenadier};
                        border-color: ${Colors.grenadier};
                    }
                }
            }
            .statusWrapper{
                display: flex;
                align-items: center;
                .dotStatus {
                    height: 12px;
                    width: 12px;
                    border-radius: 50%;
                    display: inline-block;
                    &.blocked{
                        background-color: ${Colors.darkPastelRed};
                    }
                    &.reserved{
                        background-color: ${Colors.goldDrop};
                    }
                    &.available{
                        background-color: ${Colors.irishGreen};
                    }
                }
            }
        }
    }

    .a-toggle {
        .a-toggle-mark {
            width: 95px;
            
            .on{
                background-color: #22992E;
            }     
            
            .off {
                background-color: #C52A1A;
            }
        }
    }


    .showingPageDisplay{
        p{
            color: ${Colors.mediumGrey};
        }
    }
    .paginationWrapper{
        .page-item{
            &.active>.page-link{
                background-color: ${Colors.grenadier};
                color: ${Colors.white};
            }
            .page-link{
                border: none;
                border-radius: 50%;
                color: ${Colors.mediumGrey};
                font-size: 13px;
                &.disabled{
                    background: ${Colors.gainsboroSolid} !important;
                }
            }
            .arrowsLink{
                background: ${Colors.charlestonGreen};
                color: ${Colors.white};
            }
        }
    }


`

export default ActivationSeats