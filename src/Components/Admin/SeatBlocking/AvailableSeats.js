import React, {useEffect, useState} from 'react';
import Styled from "styled-components";
import Colors from "./../../../Utilities/Styles/Colors";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import FloorImg from "./../../../Utilities/Images/Floor Plan/29th floor Rev 12122022.jpg";
import { connect } from 'react-redux';
import { _getAvailableSeats } from "../../../Store/Actions/Admin/SeatBlockingActions"
import Pagination from "./../../Shared/Pagination";
import Magnify from "./../../../Utilities/Images/Homepage/search-fill.svg";
import Minus from "./../../../Utilities/Images/Homepage/minus-fill.svg";
import Plus from "./../../../Utilities/Images/Homepage/plus-fill.svg";


const AvailableSeats = ( props) => {

    const {seatBlockingData, seatBlockingSeats, selectedSeatLocation, activeOffice, seatBookingData} = props
    console.log("AvailableSeats", seatBlockingData)
    const [ selectedSeat, setSelectedSeat] = useState([])
    // Added Start
    const [selectAllAvailable, setSelectAllAvailable] = useState(false)
    // Added end 
    const [seatsList, setSeatsList] = useState([])
    const [selectedReserve, setSelectedReserve] = useState([])
    const [submitStatus, setSubmitStatus] = useState(false)

    useEffect(() => {
        console.log('selectedSeat', selectedSeat)
    }, [selectedSeat])
    

    const handleAvailableSeats = () => {
        let endDate = (seatBlockingData.repeatTypeId === 1) ? (seatBlockingData.startDate) : (seatBlockingData.endDate)

        console.log('zzxx', seatBlockingData)
        let seatData = {
            startDate: seatBlockingData.startDate,
            endDate: endDate,
            seatLocation: seatBlockingData.seatLocationId,
            dates: seatBlockingData.dates
        }
        props._getAvailableSeats(seatData)
    }

    const pageHandler = (page) => {
        let seatData = {
            startDate: seatBlockingData.startDate,
            endDate: seatBlockingData.endDate,
            seatLocation: seatBlockingData.seatLocationId,
            dates: seatBlockingData.dates,
            page: page
        }
        props._getAvailableSeats(seatData)
    }

    const searchHandler = (e) => {
        let searchValue = e.target.value
        let searchData = {
            startDate: seatBlockingData.startDate,
            endDate: seatBlockingData.endDate,
            seatLocation: seatBlockingData.seatLocationId,
            searchKey: searchValue
        }

        const delayDebounceFn = setTimeout(() => {
            setSubmitStatus(true);
            props._getAvailableSeats(searchData)
            .then(res => {
                setSubmitStatus(false);
            })
        }, 1000)
        return () => clearTimeout(delayDebounceFn)
    }

    useEffect(() => {
        if(seatBlockingData.seatLocationId) {
            handleAvailableSeats()
        }
    }, [seatBlockingData.seatLocationId, seatBlockingData.startDate, seatBlockingData.endDate])

    useEffect(() => {
        setSelectedSeat([])
    }, [seatBlockingData.seatLocationId, activeOffice])

    const handleCheckSeats = (e, status) => {
        const value = e.target.value;
        const isChecked = e.target.checked;

        if (isChecked) {
            setSelectedSeat(prevSelected => [...prevSelected, value])
            if(status === "Reserved") {
                setSelectedReserve(prevSelected => [...prevSelected, value])
            }
            
        } else {
            setSelectedSeat(prevSelected => prevSelected.filter(item =>item !== value))
            setSelectAllAvailable(false)
            if(status === "Reserved") {
                setSelectedReserve(prevSelected => prevSelected.filter(item =>item !== value))
            }
        }
    }
    // Added Start
    const handleAllAvailableSeats = () => {
        const availableSeats = seatBlockingSeats.data.filter(option => option.status === "Available")
        const availableSeatCodes = availableSeats.map(option => option.seat_code)
        // setSelectedSeat(availableSeatCodes)
        setSelectedSeat(prevSelected => [...prevSelected, ...availableSeatCodes])
        setSelectAllAvailable(true)
        
    }

    const handleAllSeats = () => {
        const availableSeats = seatBlockingSeats.data.filter(option => option.status === "Available" || option.status === "Reserved")
        const availableSeatCodes = availableSeats.map(option => option.seat_code)
        // setSelectedSeat(availableSeatCodes)
        setSelectedSeat(prevSelected => [...prevSelected, ...availableSeatCodes])
        setSelectAllAvailable(true)

        const reservedSeatCodes = availableSeats.filter(option => option.status === "Reserved").map(option => option.seat_code)

        setSelectedReserve(prevSelected => [...prevSelected, ...reservedSeatCodes])
    }
    // Added end 

    useEffect(() => {
        props.SEAT_BLOCKING_DATA({
            ...seatBlockingData,
            seatsData: selectedSeat
        })

    }, [selectedSeat])

    useEffect(() => {
        if(selectedReserve.length) {
            props.HAS_RESERVE(true)
        } else (
            props.HAS_RESERVE(false)
        )
    }, [selectedReserve])
    
    const showZoom = () => {
        const magnify =  document.querySelector(".floor__zoom-icon-wrap--magnify")
        const minus =  document.querySelector(".floor__zoom-icon-wrap--minus")
        const plus =  document.querySelector(".floor__zoom-icon-wrap--plus")
        magnify.classList.toggle("activeBtn--magnify")
        minus.classList.toggle("activeBtn--minus")
        plus.classList.toggle("activeBtn--plus")
    }

    let zoomEvent = 100
    const zoomImg = (zoomType) => {
        const img = document.querySelector('.floor__img')

        if (zoomType === 'zoomOut' && zoomEvent > 100) {
            zoomEvent = (zoomEvent - 5)
            img.style.width = zoomEvent+'%'
            img.style.height = zoomEvent+'%'
            return zoomEvent
        } else if (zoomType === 'zoomIn') {
            zoomEvent = (zoomEvent + 5)
            img.style.width = zoomEvent+'%'
            img.style.height = zoomEvent+'%'
            return zoomEvent
        } else { return zoomEvent}
    }
    
    const trHandler = () => {
        return (
            Array.isArray(seatBlockingSeats.data) ? (
                seatBlockingSeats.data.map((option, index) => (
                    <tr key={index}>
                        <td className='td__checkbox'>
                            <div className="form-check form-check-inline checkboxIcon">
                                <input 
                                    className="form-check-input" 
                                    type="checkbox" 
                                    value={option.seat_code} 
                                    onChange={(e) => handleCheckSeats(e, option.status)}
                                    id={`inlineCheckbox${index}`}
                                    checked={selectedSeat.includes(option.seat_code)}
                                    disabled={option.status === "Blocked"}
                                />
                            </div>
                        </td>
                        <td>{option.seat_code}</td>
                        <td>
                            <div className={`statusWrapper ${(option.status === "Blocked") ? "status__tooltip" : ''}`}>
                                <span 
                                className={`dotStatus  me-1 ${
                                    (option.status === "Available") ? "available" : 
                                    (option.status === "Blocked") ? "blocked" :
                                    (option.status === "Reserved") ? "reserved" : ""
                                }`
                            }
                                ></span>
                                <span>
                                    {option.status}
                                    {(option.status === "Blocked") ? (<span className="status__tooltip-text">Remarks: {option.reason} <br/> Designation: {option.reserve_value}</span>) : ''}
                                </span>
                               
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
            {(selectedSeatLocation.length &&  Object.keys(activeOffice).length) ? 
                <React.Fragment>
                    <div className='col-12 tableTitle'>
                        <h3>Seat selection table</h3>
                        <p>Select seats that you want to block for an event.</p>
                    </div>
                    <div className='col-12 mb-3'>
                        <div className='row'>
                            <div className='col-sm-12 col-md-7'>
                                <div className='row'>
                                <div className="col-sm-12 col-md-6 searchWrapper">
                                <div className="input-group">
                                    <span className="input-group-text" >
                                        {
                                            (submitStatus) ?
                                                <FontAwesomeIcon icon='spinner' className='spinner' />
                                            :
                                                <FontAwesomeIcon icon='search' />
                                        }
                                    </span>
                                    <input type="text" className="form-control" id="name" 
                                    placeholder='Search for seat no.'
                                    autoComplete='off'
                                    onChange={searchHandler}
                                    />
                                </div>
                            </div>
                                    <div className='col-sm-12 col-md-6 text-end bookSeatWrapper'>
                                        <button className='btn me-2' onClick={handleAllAvailableSeats}>
                                            Block all available seat
                                        </button>
                                        <button className='btn' onClick={handleAllSeats}>
                                            Block all seat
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
                        <Pagination paginationData={seatBlockingSeats} changePage={(page) => pageHandler(page)} />
                    </div>
                    <div className='col'>
                        <div className='floorWrapper'>
                            <div className='floor__zoom-container'>
                                <div className='floor__zoom-wrapper'></div>
                                <button className='floor__zoom-icon-wrap floor__zoom-icon-wrap--magnify'
                                    onClick={showZoom}
                                >
                                    <img src={Magnify} alt=''/>
                                </button>
                                <button className='floor__zoom-icon-wrap floor__zoom-icon-wrap--minus'
                                onClick={() => (zoomImg('zoomOut'))}
                                >
                                    <img src={Minus} alt=''/>
                                </button>
                                <button className='floor__zoom-icon-wrap floor__zoom-icon-wrap--plus'
                                onClick={() => (zoomImg('zoomIn'))}
                                >
                                    <img src={Plus} alt=''/>
                                </button>
                            </div>
                            <div className='floor__img-wrapper'>
                                <img 
                                // src={'src/Utilities/Images/Floor Plan/25th Floor Open Area 1.jpg'} 
                                src={require(`../../../Utilities/Images/Floor Plan/${selectedSeatLocation}.jpg`)}
                                alt="floor plan" 
                                className='floor__img'/>
                            </div>
                        </div>
                        <div className='floorName'>
                            <p>{selectedSeatLocation}</p>
                        </div>
                    </div>                 
                </React.Fragment> 
                : 
                <React.Fragment>
                    <div className='row mt-5 mb-5 text-center noSeatsWrapper'>
                        <div className='col'>
                            <p>To view the available seats , please select a seat location.</p>
                        </div>
                    </div>
                </React.Fragment>
            }
        </MainWrapper>
    )
}

const mapStateToProps = (state, ownProps) => {
    return {
        seatBlockingData: state.admin_seatblocking.seatBlockingData,
        seatBlockingSeats: state.admin_seatblocking.seats,
        activeOffice: state.shared.activeOffice,
        seatBookingData: state.admin_seats.seatBookingData,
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
        HAS_RESERVE: (data) => dispatch({
            type: "HAS_RESERVE",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(AvailableSeats)


const MainWrapper = Styled.div`
    .spinner {
        animation: spin infinite 5s linear;
    }
    @keyframes spin {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }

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

                    .td__checkbox {
                        display: flex;
                        align-items: center;
                    }

                    td{

                        vertical-align: middle;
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
            text-wrap: nowrap;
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

    .status__tooltip {
        position: relative;
        display: inline-block;
       
      }
    
      .status__tooltip .status__tooltip-text {
        display: none;
        width: 290px;
        background-color: #464646;
        color: #fff;
        text-align: start;
        border-radius: 6px;
        padding: 6px 12px;
        font-size: 16px;

      
        /* Position the status__tooltip */
        position: absolute;
        right: -220px;
        top: -16px;
        z-index: 1;
      }
      
      .status__tooltip:hover .status__tooltip-text {
        display: inline-block;
      }

      .floorWrapper{
        position: relative;
        width: 615px;
        height: 561px;
        // overflow: hidden;

        .floor__img-wrapper{
            width: 100%;
            height: 561px;
            overflow: scroll;
        }

        .floor__img{
            width: 100%;
            height: 100%;
            // object-fit: fill ;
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

    .floor__zoom-container {
        position: absolute;
        right: 10px;
        top: 10px;
        z-index: 1;
    }

    .floor__zoom-wrapper {
        position: relative;
        overflow: auto;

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
            box-shadow: 0px 3px 6px #00000029;
        }

        &--minus {
            margin-bottom: 6px;
            position: absolute;
            top: 0px;
            z-index: -1;
            transition: top .5s ease;
            box-shadow: 0px 3px 6px #00000029;
        }

        &--plus {
            margin-bottom: 6px;
            position: absolute;
            top: 0px;
            z-index: -1;
            transition: top .5s ease;
            box-shadow: 0px 3px 6px #00000029;
        }
    }

    .activeBtn--magnify img{
        opacity: .5;
    }

    .activeBtn--minus {
        top: 50px;
        z-index: 2;
    }

    .activeBtn--plus {
        top: 90px;
        z-index: 2;
    }

    /* width */
    ::-webkit-scrollbar {
    width: 5px;
    height: 5px;  
    }

    // /* Track */
    // ::-webkit-scrollbar-track {
    // background: #f1f1f1;
    // }

    /* Handle */
    ::-webkit-scrollbar-thumb {
    background: #888;
    }

    /* Handle on hover */
    ::-webkit-scrollbar-thumb:hover {
    background: #555;
    }

    .table-responsive {
        overflow: visible;
    }

    
`

