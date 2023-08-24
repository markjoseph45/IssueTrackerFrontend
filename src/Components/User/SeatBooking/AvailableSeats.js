import React, { useState, useEffect } from 'react';
import Styled from "styled-components";
import Colors from "./../../../Utilities/Styles/Colors";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import FloorImg from "./../../../Utilities/Images/Floor Plan/29th floor Rev 12122022.jpg";
import { connect } from 'react-redux';
import { getSeatCodePagination } from '../../../Store/Actions/User/SeatActions';

const AvailableSeats = (props) => {

    const { seatData, paginationData, activeOffice } = props;

    // Start useState

    const [pagination, setPagination] = useState({
        lastPage: '',
        activePage: '',
        startPage: 0,
        endPage: 0
    });

    // End useState

    // Start Handlers
    const pageHandler = (page) => {
        props.getSeatCodePagination({
            seatlocation: seatData.reqSeatLocation,
            page: page
        })
    }

    const pageLinks = () => {
        let end = pagination.endPage;
        let start = pagination.startPage;
        let active = pagination.activePage;
        return (
            Array.from({ length: ((end + 1) - start) }, (_, i) => (
                (
                    <li className={`page-item ${((start + i) == active) ? 'active' : ''}`} key={i}>
                        <button className="page-link" onClick={() => pageHandler((start + i))}>
                            {start + i}
                        </button>
                    </li>
                )
            ))
        )
    }


    const getLinks = () => {
        if (Object.keys(paginationData).length){
            let links = paginationData.links;
            let lastPage = paginationData.last_page;
            let activeLink = links.find(Obj => Obj.active === true);
            let activePage = activeLink.label;
            let startPage, endPage;

            if (lastPage <= 7) { // less or eqaul to 7 pages
                startPage = 1;
                endPage = lastPage
            } else if ((Number(activePage) + 3) > lastPage) { // if activepage is near the last page
                startPage = Number(lastPage) - 6
                endPage = lastPage;
            }
            else { // get the active link in between
                startPage = Number(activePage) - 3;
                endPage = Number(activePage) + 3;
                if (startPage < 1) {
                    startPage = 1;
                    endPage = 7
                }
            }

            setPagination({
                lastPage: lastPage,
                activePage: activePage,
                startPage: startPage,
                endPage: endPage
            })
        }
    }


    const availableSeatsLink = () => {
        if (Object.keys(paginationData).length){
            if (paginationData.data.length){
                return paginationData.data.map((item, i) => (
                    <tr key={i}>
                        <td>{item.SeatID}</td>
                        <td>{item.SeatDesc}</td>
                    </tr>
                ));
            }
        }
    }

    // End Handlers


    // Start useEffect

    useEffect(() => {
      getLinks()
    }, [paginationData])
    
    // End useEffect


  return (
    <MainWrapper className='row mt-4'>

        {
        (seatData.reqSeatLocation && Object.keys(activeOffice).length) ?
            <React.Fragment>
                <div className='col-12 tableTitle'>
                    <h3>Available seats</h3>
                    <p>Refer below for the available seats based on the selected date and location.</p>
                </div>
                <div className='col tableWrapper'>
                    <div className='table-responsive'>
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Seat number</th>
                                    <th>Description</th>
                                </tr>
                            </thead>
                            <tbody>
                                {availableSeatsLink()}
                            </tbody>
                        </table>
                    </div>
                    <div className='row'>
                        <div className='col-4 showingPageDisplay'>
                            <p>Showing {paginationData.from} to {paginationData.to} of {paginationData.total}</p>
                        </div>
                        <div className='col paginationWrapper'>
                            <div className="row pagination-wrapper">
                                <nav className="">
                                    <ul className="pagination justify-content-end">
                                        <li className="page-item me-3">
                                            <button className={`page-link arrowsLink ${(pagination.activePage == 1) ? 'disabled' : ''}`}
                                                onClick={() => pageHandler(Number(pagination.activePage) - 1)}>
                                                <FontAwesomeIcon icon="chevron-left" />
                                            </button>
                                        </li>
                                        {pageLinks()}
                                        <li className="page-item ms-3">
                                            <button className={`page-link arrowsLink ${(pagination.activePage == pagination.lastPage) ? 'disabled' : ''}`}
                                                onClick={() => pageHandler(Number(pagination.activePage) + 1)}>
                                                <FontAwesomeIcon icon="chevron-right" />
                                            </button>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='col'>
                    <div className='floorWrapper'>
                        {/* <img src={FloorImg} alt="" /> */}
                        <img src="https://drive.google.com/file/d/1RIg402G0AJ1SFXqn4vwKAJr6xs3ljgzz/view?usp=drive_link" alt="" />
                    </div>
                    <div className='floorName'>
                        <p>29 Floor Segment 1</p>
                    </div>
                </div>
            </React.Fragment>
        :
            <React.Fragment>
                <div className='col-12 tableTitle'>
                    <h3>Available seats</h3>
                </div>
                <div className='col-12 mt-5 noDisplay'>
                    <p>To view available seats, please select a seat location</p>
                </div>
            </React.Fragment>
        }


    </MainWrapper>
  )
}


const mapStateToProps = (state, ownProps) => {
    return {
        seatData: state.seats.seatData,
        paginationData: state.seats.paginationData,
        activeOffice: state.offices.activeOffice,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        getSeatCodePagination: (data) => dispatch(
            getSeatCodePagination(data)
        ),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(AvailableSeats)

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