import React from 'react';
import Styled from "styled-components";
import Colors from "./../../../Utilities/Styles/Colors";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import FloorImg from "./../../../Utilities/Images/Floor Plan/29th floor Rev 12122022.jpg";

const AvailableSeats = () => {

    const trHandler = () => {
        return (
            Array.from(Array(10), (e, i) => {
                return (
                    <tr key={i}>
                        <td>JDLKAJD8091</td>
                        <td>Lorem ipsum dolor sit amet consectetur adipisicing elit.</td>
                    </tr>
                )
            })
        )
    }

    return (
        <MainWrapper className='row mt-4'>
            <div className='col-12 tableTitle'>
                <h3>Available parking location</h3>
                <p>Refer below for the available seats based on the selected date and location.</p>
            </div>
            <div className='col tableWrapper'>
                <div className='table-responsive'>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Parking slot</th>
                                <th>Parking description</th>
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
            <div className='col'>
                <div className='floorWrapper'>
                    <img src={FloorImg} alt="" />
                </div>
                <div className='floorName'>
                    <p>29 Floor Segment 1</p>
                </div>
            </div>

            <div className='col mt-5 noDisplay d-none'>
                <p>To view available seats, please select a seat location</p>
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
    .tableWrapper{
        table{
            thead{
                th{
                    background: ${Colors.porcelain};
                    font-weight: 600;
                }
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
                background-color: ${Colors.grenadier};;
                color: ${Colors.white};
            }
            .page-link{
                border: none;
                border-radius: 50%;
                color: ${Colors.mediumGrey};
                font-size: 13px;
                &.disabled{
                    background: ${Colors.gainsboroSolid}; !important;
                }
            }
            .arrowsLink{
                background: ${Colors.blackCow};
                color: ${Colors.white};
            }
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
    .noDisplay{
        p{
            text-align: center;
            font-weight: 700;
            font-size: 18px;
            color: ${Colors.blackCow};
        }
    }
`

export default AvailableSeats