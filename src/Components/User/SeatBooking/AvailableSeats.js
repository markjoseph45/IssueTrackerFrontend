import React, { useState, useEffect } from 'react';
import Styled from "styled-components";
import Colors from "./../../../Utilities/Styles/Colors";
import FloorImg from "./../../../Utilities/Images/Floor Plan/29th floor Rev 12122022.jpg";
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

    console.log(seatData)
    console.log(activeOffice)
    console.log(paginationData)

    const availableSeatsList = () => {
        if (Object.keys(paginationData).length){

            console.log(paginationData.data)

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
                        <img src={FloorImg} alt="" />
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