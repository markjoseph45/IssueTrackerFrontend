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
                        <td>MDAKDJSAKD78</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td></td>
                    </tr>
                )
            })
        )
    }

    return (
        <MainWrapper className='row mt-4'>
            <div className='col-12 tableTitle'>
                <h3>Available seats</h3>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
            </div>
            <div className='col-12 mb-3'>
                <div className='row'>
                    <div className='col-sm-12 col-md-4 searchWrapper'>
                        <div className="input-group">
                            <span className="input-group-text" >
                                <FontAwesomeIcon icon='search' />
                            </span>
                            <input type="text" className="form-control" placeholder="Search for seat no." />
                        </div>
                    </div>
                </div>
            </div>
            <div className='col tableWrapper'>
                <div className='table-responsive'>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Seat number</th>
                                <th>Employee name</th>
                                <th>Group</th>
                                <th>Status</th>
                                <th width="15%" className='text-center'>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>JDLKAJD8091</td>
                                <td>Ronald Reyuez Contreras</td>
                                <td>Digital Solutions Development</td>
                                <td>Reserved</td>
                                <td>
                                    <button className='btn'>
                                        <FontAwesomeIcon icon="pencil" />
                                    </button>
                                    <button className='btn'>
                                        <FontAwesomeIcon icon="trash" />
                                    </button>
                                </td>
                            </tr>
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
`

export default AvailableSeats