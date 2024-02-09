import React, { useState, useEffect } from 'react';
import Styled from "styled-components";
import Colors from "./../../../Utilities/Styles/Colors";
import FloorImg from "./../../../Utilities/Images/Floor Plan/29th floor Rev 12122022.jpg";
import Magnify from "./../../../Utilities/Images/Homepage/search-fill.svg";
import Minus from "./../../../Utilities/Images/Homepage/minus-fill.svg";
import Plus from "./../../../Utilities/Images/Homepage/plus-fill.svg";
import { connect } from 'react-redux';
import { _getSeatCodePagination } from '../../../Store/Actions/User/SeatActions';
import Pagination from "./../../Shared/Pagination";

const AvailableSeats = (props) => {

    const { seatData, paginationData, activeOffice } = props;

    // Start Handlers
    const pageHandler = (page) => {
        props._getSeatCodePagination({
            seatlocation: seatData.reqSeatLocation,
            page: page
        })
    }

    const availableSeatsList = () => {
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
                                {availableSeatsList()}
                            </tbody>
                        </table>
                    </div>

                        <Pagination paginationData={paginationData} changePage={(page) => pageHandler(page)} />

                </div>
                <div className='col'>
                    <div className='floorWrapper'>
                        <div className='floor__zoom-wrapper'>
                            <button className='floor__zoom-icon-wrap floor__zoom-icon-wrap--magnify'
                            >
                                <img src={Magnify} alt=''/>
                            </button>
                            <button className='floor__zoom-icon-wrap floor__zoom-icon-wrap--minus'
                            
                            >
                                <img src={Minus} alt=''/>
                            </button>
                            <button className='floor__zoom-icon-wrap floor__zoom-icon-wrap--plus'
                            
                            >
                                <img src={Plus} alt=''/>
                            </button>
                        </div>
                        <div className='floor__img'>
                            <img src={FloorImg} alt="" />
                        </div>
                        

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
        activeOffice: state.shared.activeOffice,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _getSeatCodePagination: (data) => dispatch(
            _getSeatCodePagination(data)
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
    .floorWrapper{
        position: relative;
        width: 615px;
        height: 561px;
        overflow: hidden;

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

    .floor__zoom-wrapper {
        position: absolute;
        right: 10px;
        top: 10px;

    }

    .floor__zoom-icon-wrap {
        width: 39px;
        height: 35px;
        box-shadow: 0px 3px 6px #00000029;
        border-radius: 10px;
        opacity: 1;
        background: #DEDEDE;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;

        img {
            object-fit: cover;
            width: 15px;
            height: 15px;
        }

        &--magnify {
            margin-bottom: 18px;

        }

        &--minus {
            margin-bottom: 6px;

        }
        
    }
`