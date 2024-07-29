import React, { useState, useEffect } from 'react';
import Styled from "styled-components";
import Colors from "./../../../Utilities/Styles/Colors";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import FloorImg from "./../../../Utilities/Images/Floor Plan/29th floor Rev 12122022.jpg";
import { connect } from 'react-redux';
import { _getSeatCodes } from '../../../Store/Actions/Admin/SeatBookingActions';
import Pagination from "./../../Shared/Pagination";
import ReserveTo from "./ReserveTo";
// import FloorPlan from '../../Shared/FloorPlan';

import Magnify from "./../../../Utilities/Images/Homepage/search-fill.svg";
import Minus from "./../../../Utilities/Images/Homepage/minus-fill.svg";
import Plus from "./../../../Utilities/Images/Homepage/plus-fill.svg";
import FloorPlan from '../../Shared/FloorPlan';


const AvailableSeats = (props) => {

    // const { seatBookingData, seatsList } = props;
    const { 
        seatBookingData, 
        errors, 
        activeOffice
    } = props;

    const [editItem, setEditItem] = useState({});
    const [addedEmp, setAddedEmp] = useState([
        // {
        //     ReqSeatID: '',
        //     reqEmail: '',
        //     reqGUID: '',
        //     EmpType: ''
        //     ['Employee Code']: '',
        //     EmpName: '',
        //     vcGroupDesc: ''
        // }
    ]);

    const [tempSeat, setTempSeat] = useState([])
    const [seatsList, setSeatsList] = useState([])
    const [searchStatus, setSearchStatus] = useState(false)
    const [searchKey, setSearchKey] = useState(null)
    const [submitStatus, setSubmitStatus] = useState(false)

    const pageHandler = (page) => {
        let data = {
            reqDate: seatBookingData.reqDate,
            reqTimeIn: seatBookingData.reqTimeIn,
            reqTimeOut: seatBookingData.reqTimeOut,
            seatLocation: seatBookingData.reqSeatLocation,
            searchKey: searchKey,
            page: page
        }
        props._getSeatCodes(data)
        .then(res => {
            setTempSeat(res.data)
            setSearchStatus(false)
        })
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
                            <button className='btn' onClick={() => deleteHandler(item)}
                                disabled={item.BookingStatus || !item.EmpName}>
                                <FontAwesomeIcon icon="trash" />
                            </button>
                        </td>
                    </tr>
                ));
            }else{
                return (
                    <tr className='trWrapper'>
                        <td colSpan={5}>
                            <p className='text-danger fw-bold text-center pt-2'>No results found.</p>
                        </td>
                    </tr>
                );
            }
        }
    }

    const addEmployeeHandler = (item) => {
        let resIndex = addedEmp.findIndex(obj => obj.SeatID === item.SeatID);
        if (resIndex === -1) { // push new object
            setAddedEmp(current => [
                ...current,
                item
            ])
        } else { // update old item
            let newList = [...addedEmp];
            newList[resIndex] = item;
            setAddedEmp(newList);
        }
        let newSeatList = {...tempSeat};
        let seatIndex = newSeatList.data.findIndex(obj => obj.SeatID === item.SeatID)
        newSeatList.data[seatIndex] = item;
        setTempSeat(newSeatList);
    }   


    const addedEmpList = () => {
        console.log({ tempSeat })
        if (Object.keys(tempSeat).length) {
            if (tempSeat.data.length) {
                let newSeatList = [...tempSeat.data];
                addedEmp.forEach(item => {
                    let seatIndex = newSeatList.findIndex(obj => obj.SeatID === item.SeatID)
                    if (seatIndex !== -1) {
                        newSeatList[seatIndex] = item;
                    }
                })
                setSeatsList({
                    ...tempSeat,
                    data: newSeatList
                })
            }else{
                setSeatsList({
                    ...tempSeat,
                })
            }
        }
    }

    const deleteHandler = (item) => {
        let arrayIndex = addedEmp.findIndex(obj => obj.SeatID === item.SeatID);
        if (arrayIndex !== -1){
            let newEmp = [...addedEmp];
            newEmp.splice(arrayIndex, 1)
            setAddedEmp(newEmp)
            let newSeatList = { ...tempSeat };
            let seatIndex = newSeatList.data.findIndex(obj => obj.SeatID === item.SeatID)
            newSeatList.data[seatIndex] = {
                ...item,
                EmpName: '',
                'Employee Code': '',
                EmpType: '',
                vcGroupDesc: '',
                ReqGUID: '',
                Email: ''
            };;
            setTempSeat(newSeatList);
        }
    }

    const removeEditItemHandler = () => {
        setEditItem({})
    }
    
    // end Handler


    // start useEffect
    useEffect(() => {
        let data = {
            reqDate: seatBookingData.reqDate,
            reqTimeIn: seatBookingData.reqTimeIn,
            reqTimeOut: seatBookingData.reqTimeOut,
            seatLocation: seatBookingData.reqSeatLocation,
            searchKey: searchKey,
            page: 1
        }

        const delayDebounceFn = setTimeout(() => {
            if(searchKey !== null) {
                setSubmitStatus(true);
                props._getSeatCodes(data)
                .then(res => {
                    setSubmitStatus(false);
                    setTempSeat(res.data)
                    setSearchStatus(false)
                })
            }
            
        }, 2000)

        return () => clearTimeout(delayDebounceFn)
    }, [searchKey])

    useEffect(() => {
        addedEmpList();
    }, [tempSeat])


    useEffect(() => {
        if(seatBookingData.reqSeatLocation){
            pageHandler(1)
        }else{
            props.ADMIN_SEAT_CODES([])
        }
        setAddedEmp([])
        setTempSeat([])
    }, [seatBookingData.reqSeatLocation])


    useEffect(() => {
      props.newAddedEmp(addedEmp)
    }, [addedEmp])
    
    // end useEffect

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

    return (
        <MainWrapper className='row mt-4'>

            {/* <ReserveTo editItem={editItem} /> */}

        {
            (Object.keys(seatsList).length) ?
            // (Object.keys(activeOffice).length) ?
                <React.Fragment>
                    
                    <ReserveTo editItem={editItem} removeEditItem={() => removeEditItemHandler()} addEmployee={(item) => addEmployeeHandler(item)} />
                    
                    <div className='col-12 tableTitle'>
                        <h3>Available seats</h3>
                        <p>Click the edit icon to select a seat number and assign the seat to an employee by inputting their name in the "Reserve to" pop-up.</p>
                    </div>
                    <div className='col-12 mb-3'>
                        <div className='row align-items-center'>
                            <div className='col-sm-12 col-md-4 searchWrapper'>
                                <div className="input-group">
                                    <span className="input-group-text" >
                                        {
                                            (submitStatus) ?
                                                <FontAwesomeIcon icon='spinner' className='spinner' />
                                                :
                                                <FontAwesomeIcon icon='search' />
                                        }
                                    </span>
                                    <input 
                                    type="text" 
                                    className="form-control" 
                                    placeholder="Search for seat no."
                                    autoComplete='off'
                                    onChange={(e) => setSearchKey(e.target.value)}
                                    value={searchKey}
                                    />
                                </div>
                            </div>
                                {
                                    ('ReqSeatIDArray' in errors) ?
                                        <div className='col'>
                                            <small className='text-danger'>Please add at least one employee.</small>
                                        </div>
                                        : null
                                }
                        </div>
                    </div>
                    <div className='col-md-12 col-xl-7 col-sm-12 tableWrapper'>
                        <div className='table-responsive'>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th width="20%" className='text-center'>Seat number</th>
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
            <div className='col-md-12 col-xl-5 col-sm-12'>
                <div className='row'>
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
                        {(seatBookingData.reqSeatLocation.length) ? (<div className='floor__img-wrapper'>
                            <img 
                            src={require(`../../../Utilities/Images/Floor Plan/${seatBookingData.reqSeatLocation}.jpg`)}
                            alt="floor plan" 
                            className='floor__img'/>
                        </div>) : (null)}
                    </div>
                    <div className='floorName'>
                        <p>{seatBookingData.reqSeatLocation}</p>
                    </div>
                </div>
            </div>
                </React.Fragment>
                // : null
            : 
            <React.Fragment>
                <div className='col-12 tableTitle'>
                    <h3>Available seats</h3>
                </div>
                <div className='col-12 mt-5 noDisplay'>
                    <p>To view the available seats, please select a seat location.</p>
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
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _getSeatCodes: (data) => dispatch(
            _getSeatCodes(data)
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
    .spinner {
        animation: spin infinite 5s linear;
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

    .btn {
        color: black;

        &:disabled {
            color: #999999;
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
    .floorWrapper{
        position: relative;
        width: 493px;
        height: 450px;
        overflow: hidden;

        .floor__img-wrapper{
            width: 100%;
            height: 100%;
            overflow: scroll;
        }

        .floor__img{
            width: 100%;
            height: 100%;
            // object-fit: fill ;
            object-fit: contain;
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

    @media only screen and (max-width: 600px) {
        .floorWrapper{
            margin-top: 2rem;
            height: auto;
            .floor__img-wrapper{
                height: auto;
            }
        }
    }
    
`