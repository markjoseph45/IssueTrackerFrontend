import React, {useEffect, useState} from 'react';
import Styled from "styled-components";
import Colors from "./../../../Utilities/Styles/Colors";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import FloorImg from "./../../../Utilities/Images/Floor Plan/29th floor Rev 12122022.jpg";
import { connect } from 'react-redux';
import { _getAvailableSeats } from "../../../Store/Actions/Admin/SeatBlockingActions"


const AvailableSeats = (props) => {

    const {seatBlockingData, seatBlockingSeats} = props
    const [ selectedSeat, setSelectedSeat] = useState([])
    // Added Start
    const [selectAllAvailable, setSelectAllAvailable] = useState(false)
    // Added end 

    const handleAvailableSeats = () => {
        let seatData = {
            startDate: seatBlockingData.startDate,
            endDate: seatBlockingData.endDate,
            seatLocation: seatBlockingData.seatLocationId,
        }
        props._getAvailableSeats(seatData)
    }

    useEffect(() => {
        if(seatBlockingData.seatLocationId) {
            handleAvailableSeats()
        }
    }, [seatBlockingData.seatLocationId])


    const handleCheckSeats = (e) => {
        const value = e.target.value;
        const isChecked = e.target.checked;
        console.log(selectAllAvailable)
        if (isChecked) {
            
            setSelectedSeat(prevSelected => [...prevSelected, value])
            
        } else {
            setSelectedSeat(prevSelected => prevSelected.filter(item =>item !== value))
            console.log('Uncheck')
            setSelectAllAvailable(false)

        }
    }
    // Added Start
    const handleAllAvailableSeats = () => {
        const availableSeats = seatBlockingSeats.data.filter(option => option.status === "Available")
        const availableSeatCodes = availableSeats.map(option => option.seat_code)
        setSelectedSeat(availableSeatCodes)
        setSelectAllAvailable(true)
    }

    const handleAllSeats = () => {
        const availableSeats = seatBlockingSeats.data.filter(option => option.status === "Available" || option.status === "Reserve")
        const availableSeatCodes = availableSeats.map(option => option.seat_code)
        setSelectedSeat(availableSeatCodes)
        setSelectAllAvailable(true)
    }
    // Added end 

    useEffect(() => {
        // console.log(selectedSeat)
        props.SEAT_BLOCKING_DATA({
            ...seatBlockingData,
            seatsData: selectedSeat
        })

    }, [selectedSeat])
    

    const trHandler = () => {
// console.log((`seat blocing seats`,seatBlockingSeats))
        return (
            Array.isArray(seatBlockingSeats.data) ? (
                seatBlockingSeats.data.map((option, index) => (
                    <tr key={index}>
                        <td>
                            <div className="form-check form-check-inline checkboxIcon">
                                <input 
                                    className="form-check-input" 
                                    type="checkbox" 
                                    // id="inlineCheckbox1" 
                                    value={option.seat_code} 
                                    onChange={handleCheckSeats}
                                        // Added Start
                                    id={`inlineCheckbox${index}`}
                                    checked={selectedSeat.includes(option.seat_code)}
                                        // Added end 
                                />
                            </div>
                        </td>
                        <td>{option.seat_code}</td>
                        <td>
                            <div className='statusWrapper'>
                                <span 
                                className={`dotStatus me-1 ${
                                    (option.status === "Available") ? "available" : 
                                    (option.status === "Blocked") ? "blocked" :
                                    (option.status === "Reserved") ? "reserved" : ""
                                }`
                            }
                                ></span>
                                <span>{option.status}</span>
                            </div>
                        </td>
                        <td>{option.assigned_admin}</td>
                    </tr>
                )) 
            ) : ("")

            
        )
    }

   

    return (
        <MainWrapper className='row mt-4'>
            {<>
                    <div className='col-12 tableTitle'>
                        <h3>Select seats you want to block</h3>
                        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit, set diam nonumy eirmond tempor indivut ui.</p>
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
                                            <input type="text" className="form-control" placeholder="Search for seat no." />
                                        </div>
                                    </div>
                                    <div className='col-sm-12 col-md-6 text-end bookSeatWrapper'>
                                        <button className='btn me-2' onClick={handleAllAvailableSeats}>
                                            Book all available seat
                                        </button>
                                        <button className='btn' onClick={handleAllSeats}>
                                            Book all seat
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
                                        <th></th>
                                        <th>Seat number</th>
                                        <th>Status</th>
                                        <th>Assigned admin</th>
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
            </>
            }

        </MainWrapper>
    )
}

const mapStateToProps = (state, ownProps) => {
    return {
        seatBlockingData: state.admin_seatblocking.seatBlockingData,
        seatBlockingSeats: state.admin_seatblocking.seats
        // activeOffice: state.shared.activeOffice,

    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _getAvailableSeats: (data) => dispatch(
            _getAvailableSeats(data)
        ),
        SEAT_BLOCKING_DATA: (data) => dispatch({
            type: "SEAT_BLOCKING_DATA",
            payload: data
        }),
        SEAT_BLOCKING_SEATS: (data) => dispatch({
            type: "SEAT_BLOCKING_SEATS",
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

    .noDisplay {
        p {
            text-align: center;
            font-weight: 700;
            font-size: 18px;
            color: ${Colors.blackCow};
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
                tr{
                    td{
                        .checkboxIcon{
                            input{
                                border-color: ${Colors.mediumGrey};
                                &:checked{
                                    background-color: ${Colors.grenadier};
                                    border-color: ${Colors.grenadier};
                                }
                            }
                        }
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
    .bookSeatWrapper{
        button{
            height: 45px;
            background: ${Colors.grenadier};
            color: ${Colors.white};
            border-radius: 4px;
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

