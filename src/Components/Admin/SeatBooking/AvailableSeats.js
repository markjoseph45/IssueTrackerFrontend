import React, { useState, useEffect } from 'react';
import Styled from "styled-components";
import Colors from "./../../../Utilities/Styles/Colors";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import FloorImg from "./../../../Utilities/Images/Floor Plan/29th floor Rev 12122022.jpg";
import { connect } from 'react-redux';
import { getSeatCodes } from '../../../Store/Actions/Admin/SeatBookingActions';
import Pagination from "./../../Shared/Pagination";
import ReserveTo from "./ReserveTo";

const AvailableSeats = (props) => {

    const { seatBookingData, seatsList, addedEmp } = props;

    const [editItem, setEditItem] = useState({})

    const pageHandler = (page) => {
        let data = {
            reqDate: seatBookingData.reqDate,
            reqTimeIn: seatBookingData.reqTimeIn,
            reqTimeOut: seatBookingData.reqTimeOut,
            seatLocation: seatBookingData.reqSeatLocation,
            page: page
        }
        props.getSeatCodes(data)
    }

    const editHandler = (item) => {
        setEditItem(item)
    }

    const listHandler = () => {
        if (Object.keys(seatsList).length) {
            if (seatsList.data.length) {
                return seatsList.data.map((item, i) => (
                    <tr key={i} className='trWrapper'>
                        <td>{item.SeatID}</td>
                        <td>{(item.EmpName) ? item.EmpName : '-'}</td>
                        <td>{(item.vcGroupDesc) ? item.vcGroupDesc : '-'}</td>
                        <td>{(item.BookingStatus) ? item.BookingStatus : '-'}</td>
                        <td>
                            <button className='btn' onClick={() => editHandler(item)}
                                disabled={item.BookingStatus}>
                                <FontAwesomeIcon icon="pencil" />
                            </button>
                            <button className='btn'
                                disabled={item.BookingStatus}>
                                <FontAwesomeIcon icon="trash" />
                            </button>
                        </td>
                    </tr>
                ));
            }
        }
    }

    const addEmployeeHandler = (item) => {
        let updatedList = [...seatsList.data];
        let arrayIndex = seatsList.data.findIndex(seats => seats.SeatID === item.SeatID);
        updatedList[arrayIndex] = item;
        console.log({ item })
        console.log({ updatedList })
        props.ADMIN_SEAT_CODES({
            ...seatsList,
            data: updatedList
        })
    }

    console.log({ seatsList })
    console.log({ addedEmp })

    const addedEmpList = () => {
        // if (Object.keys(seatsList).length){
        //     if (seatsList.data.length) {
        //         let addedEmp = seatsList.data.filter(obj => obj.EmpName !== null);
        //         console.log({ addedEmp })
        //     }
        // }
    }
    // end Handler


    // start useEffect

    useEffect(() => {
      addedEmpList()
    }, [seatsList])


    useEffect(() => {
      if(seatBookingData.reqSeatLocation){
          pageHandler(1)
      }else{
          props.ADMIN_SEAT_CODES([])
      }
    }, [seatBookingData.reqSeatLocation])
    
    // end useEffect

    return (
        <MainWrapper className='row mt-4'>

            {/* <ReserveTo editItem={editItem} /> */}

        {
            (Object.keys(seatsList).length) ?
                (seatsList.data.length) ?
                    <React.Fragment>
                        
                        <ReserveTo editItem={editItem} addEmployee={(item) => addEmployeeHandler(item)} />
                        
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
                                        {listHandler()}
                                    </tbody>
                                </table>
                            </div>

                            <Pagination paginationData={seatsList} changePage={(page) => pageHandler(page)} />

                        </div>
                        <div className='col-sm-12 col-md-5'>
                            <div className='floorWrapper'>
                                <img src={FloorImg} alt="" />
                            </div>
                            <div className='floorName'>
                                <p>29 Floor Segment 1</p>
                            </div>
                        </div>
                    </React.Fragment>
                : null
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
        seatBookingData: state.admin_seats.seatBookingData,
        activeOffice: state.shared.activeOffice,
        seatsList: state.admin_seats.seatsList,
        addedEmp: state.admin_seats.addedEmp,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        getSeatCodes: (data) => dispatch(
            getSeatCodes(data)
        ),
        ADMIN_SEAT_CODES: (data) => dispatch({
            type: "ADMIN_SEAT_CODES",
            payload: data
        }),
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
            tbody{
                td{
                    padding-top: 2px;
                    padding-bottom: 2px;
                    button:disabled{
                        border-color: transparent;
                    }
                }
            }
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