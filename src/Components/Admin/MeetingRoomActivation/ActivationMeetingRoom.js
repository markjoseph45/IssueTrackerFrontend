import React, { useState, useEffect } from 'react';
import Styled from "styled-components";
import Colors from "../../../Utilities/Styles/Colors";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import FloorImg from "./../../../Utilities/Images/Floor Plan/29th floor Rev 12122022.jpg";
import { Switch } from 'appkit-react';
import { connect } from 'react-redux';
import {_getSeatlocations, _saveMeetingRoom} from "../../../Store/Actions/Admin/ActivationAction"
import Pagination from "./../../Shared/Pagination";
import Magnify from "./../../../Utilities/Images/Homepage/search-fill.svg";
import Minus from "./../../../Utilities/Images/Homepage/minus-fill.svg";
import Plus from "./../../../Utilities/Images/Homepage/plus-fill.svg";

const ActivationSeats = ({props, locationId, seatDesc}) => {

    const { activationData, toActivate } = props

    const [data, setData] = useState(activationData.data)
    // const [selectedSeat, setSelectedSeat] = useState([])
    const [selectedCheck, setSelectedCheck] = useState([])
    const [checkBoxAll, setCheckBoxAll] = useState([])
    const [status, setStatus] = useState('')
    const [deactivateMeetingRoom, setDeactivateMeetingRoom] = useState([])
    const [activateMeetingRoom, setActivateMeetingRoom] = useState([])
    // const [searchKey, setSearchKey] = useState('')
    const [submitStatus, setSubmitStatus] = useState(false)

    // only for checkinf of data
    useEffect(() => {
        console.log("activateMeetingRoom", activateMeetingRoom)
        console.log("deactivateMeetingRoom", deactivateMeetingRoom)
    }, [activateMeetingRoom, deactivateMeetingRoom])

    useEffect(() => {
        return console.log("selectedCheck", selectedCheck)
    }, [selectedCheck])
    
    useEffect(() => {
        return console.log("data", data)
    }, [data])

    // useEffect(() => {
    //     props.ACTIVATION_TOACTIVATE({
    //         ...toActivate, 
    //         meeting_id: selectedSeat,
    //         status: status
    //     })  
    // }, [selectedSeat])

    useEffect(() => {
        props.ACTIVATION_TOACTIVATE({
            ...toActivate, 
            meetingDeactivate: deactivateMeetingRoom,
            meetingActivate: activateMeetingRoom
        }) 
    }, [deactivateMeetingRoom,activateMeetingRoom])

    const pageHandler = (page) => {
        let activationData = {
            meeting_floor_id: locationId,
            page: page
        }
        props._getMeetingRooms(activationData)
    }

    const handleSwitchChange = (index, seatCode) => (checked ) =>{
        const newData = [ ...data]
        newData[index].status = checked ? '1' : '0';
        if(checked && 
            !activateMeetingRoom.includes(seatCode) && 
            !deactivateMeetingRoom.includes(seatCode)) {
            setActivateMeetingRoom(prevSeatCode => [...prevSeatCode, seatCode])
        } else if (!checked && 
            activateMeetingRoom.includes(seatCode) && 
            !deactivateMeetingRoom.includes(seatCode)){
            setActivateMeetingRoom(prevSelected => prevSelected.filter(item =>item !== seatCode))
            setStatus('')
        } else if (!checked && 
            !activateMeetingRoom.includes(seatCode)) {
            setDeactivateMeetingRoom(prevSeatCode => [...prevSeatCode, seatCode])
        } else {
            setDeactivateMeetingRoom(prevSelected => prevSelected.filter(item =>item !== seatCode)) 
        }
        setData(newData)
    }

    const handleCheckbox = (e) => {
        const value = e.target.value
        const isChecked = e.target.checked;
        if(value === "selectAll") {
            const allSeatCodes = data.map(option => option.meeting_id)
            if(isChecked) {
                setSelectedCheck([...selectedCheck,...allSeatCodes])
            } else {
                setSelectedCheck(prevSelected => 
                    prevSelected.filter(item => !allSeatCodes.includes(item))
                )
            }
        } else if (isChecked) {
            setSelectedCheck(prevSelected => [...prevSelected, value])            
        } else {
            checkBoxAll.checked = false
            setSelectedCheck(prevSelected => prevSelected.filter(item =>item !== value))
        }
    }

    const handleActivateBtn = (e) => {
        const btnAction = e.target.value
        let updatedData = data
        if(btnAction === 'setToActivate') {
            updatedData = data.map(seat => ({
                ...seat, 
                status: selectedCheck.includes(seat.meeting_id) ? "1" : seat.status
            }))

            // Define a wrapper function to retain the old value and add seat code
            const activateAndUpdate = (oldActivateMeetingRoom, newSeatCode) => {
                // Invoke the original setDeactivateMeetingRoom with both old and new values
                oldActivateMeetingRoom(oldValue => [...oldValue, newSeatCode]);
            };

            // Filter seats to deactivate
            let toActivate = data.filter(seat => {
                // Check if seat code is included in selectedCheck and status is '0'
                return selectedCheck.includes(seat.meeting_id) && seat.status === '0';
            });

            // Now deactivate the filtered seats
            toActivate.forEach(seat => {
                if (!deactivateMeetingRoom.includes(seat.meeting_id)) {
                    activateAndUpdate(setActivateMeetingRoom, seat.meeting_id);
                } else if (deactivateMeetingRoom.includes(seat.meeting_id)) {
                    setDeactivateMeetingRoom(prevSelected => prevSelected.filter(item =>item !== seat.meeting_id))
                }
            });

        } else  {
            updatedData = data.map(seat => ({
                ...seat, 
                status: selectedCheck.includes(seat.meeting_id) ? "0" : seat.status
            }))

            const deactivateAndUpdate = (oldDeactivateMeetingRoom, newSeatCode) => {
                oldDeactivateMeetingRoom(oldValue => [...oldValue, newSeatCode]);
            };

            let toDeactivate = data.filter(seat => {
                return selectedCheck.includes(seat.meeting_id) && seat.status === '1';
            });

            toDeactivate.forEach(seat => {
                if (!activateMeetingRoom.includes(seat.meeting_id)) {
                    deactivateAndUpdate(setDeactivateMeetingRoom, seat.meeting_id);
                } else if (activateMeetingRoom.includes(seat.meeting_id)) {
                    setActivateMeetingRoom(prevSelected => prevSelected.filter(item =>item !== seat.meeting_id)) 
                }
            });

        //     // console.log('UpdateData', updatedData)
        //     // props.ACTIVATION_TOACTIVATE({
        //     //     ...toActivate, 
        //     //     seatCodes: selectedSeat,
        //     //     status: "0"
        //     // })

        
        // props.ACTIVATION_TOACTIVATE({
        //     ...toActivate, 
        //     seatCodesDeactivate: deactivateMeetingRoom
        // })

        
        }

        console.log('PROPS seatCodesDeactivate', deactivateMeetingRoom)
        setData(updatedData)
    }

    const searchHandler = (e) => {
        let searchValue = e.target.value
        let searchData = {
            meeting_floor_id: locationId,
            searchKey: searchValue
        }
        const delayDebounceFn = setTimeout(() => {
            setSubmitStatus(true);
            props._getMeetingRooms(searchData)
            .then(res => {
                setSubmitStatus(false);
            })
        }, 1000)
        return () => clearTimeout(delayDebounceFn)
    
        }

    const handleSwitchStatus = (status, code) => {
        if(activateMeetingRoom.includes(code) && status === "0") {
            return true
        } else if (deactivateMeetingRoom.includes(code) && status === "1") {
            return false
        } else {
            return status === "1"
        }
    }

    useEffect(() => {
        setData(activationData.data)
        let setA = new Set()
        let setB = new Set(selectedCheck)
        activationData.data.forEach(obj => {
            setA.add(obj.meeting_id)
        })

        let allInB = [...setA].every(element => setB.has(element))
        if (checkBoxAll) {
        switch(allInB) {
            case true:
                checkBoxAll.checked = true 
                break;
            case false:
                checkBoxAll.checked = false 
                break;
            default:
            }

            console.log(checkBoxAll)
        }
    }, [activationData])
    
    const trHandler = () => {
        return (
            Array.isArray(data) ? (
                data.map((option, index) => (
                    <tr key={index}>
                    <td>
                        <div className="form-check form-check-inline checkboxIcon">
                            <input 
                                className="form-check-input" 
                                type="checkbox" 
                                id={`inlineCheckbox${index}` }
                                value={option.meeting_id}
                                onChange={handleCheckbox} 
                                checked={selectedCheck.includes(option.meeting_id)}
                            />
                                
                        </div>
                    </td>
                    <td>{option.desc}</td>
                    <td>
                        {option.remarks}
                    </td>
                    <td>
                        <Switch
                            // checked={option.status === '1'}
                            // checked={(deactivateMeetingRoom.includes(option.meeting_id) || 
                            //     activateMeetingRoom.includes(option.meeting_id)) ? 
                            //     !Number(option.status) : Number(option.status)}

                            checked={handleSwitchStatus(option.status, option.meeting_id)}
                            onChange={handleSwitchChange(index, option.meeting_id)}
                            onText="Activated  "
                            offText="Deactivated"
                            value={option.meeting_id}
                            
                        />
                    </td>
                </tr>
                )) 
            ) : ("")
        )
    }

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
            <div className='col-12 tableTitle'>
                <h3>Select meeting rooms you want to activate and deactivate</h3>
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
                                    placeholder='Search for meeting room'
                                    autoComplete='off'
                                    onChange={searchHandler}
                                    />
                                </div>
                            </div>
                            <div className='col-sm-12 col-md-6 text-end activateMeetingRoomWrapper'>
                            <button 
                                    className='btn me-2'
                                    onClick={handleActivateBtn}
                                    value={'setToActivate'}
                                    disabled={!selectedCheck.length}
                                >
                                    Set to activate
                                </button>
                                <button 
                                    className='btn'
                                    onClick={handleActivateBtn}
                                    value={'setToDeactivate'}
                                    disabled={!selectedCheck.length}
                                >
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
                                        <input 
                                            className="form-check-input" 
                                            type="checkbox" 
                                            id="inlineCheckbox" 
                                            value="selectAll" 
                                            onChange={handleCheckbox}
                                            ref={ref => setCheckBoxAll(ref)}/>
                                    </div>
                                </th>
                                <th><span>Meeting room</span></th>
                                <th>Remarks</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {trHandler()}
                        </tbody>
                    </table>
                </div>
                <Pagination paginationData={activationData} changePage={(page) => pageHandler(page)} />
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
                        src={require(`../../../Utilities/Images/Floor Plan/${seatDesc}.jpg`)}
                        alt="floor plan" 
                        className='floor__img'/>
                    </div>
                </div>
                <div className='floorName'>
                    <p>{seatDesc}</p>
                </div>
            </div> 
        </MainWrapper>        
        )

}

const mapStateToProps = (state, ownProps) => {
    return {
        activationData: state.activation.activationData,
        toActivate: state.activation.toActivate
    }
}


const mapDispatchToProps = (dispatch) => {
    return {
        _getSeatlocations: (data) => dispatch(
            _getSeatlocations(data)
        ),
        _saveMeetingRoom: (data) => dispatch(
            _saveMeetingRoom(data)
        ),
        ACTIVATION_SEATS: (data) => dispatch({
            type: "ACTIVATION_SEATS",
            payload: data
        }),
        ACTIVATION_TOACTIVATE: (data) => dispatch({
            type: "ACTIVATION_TOACTIVATE",
            payload: data
        }),

        
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ActivationSeats)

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
                padding-left: .8rem;
            }     
            
            .off {
                background-color: #C52A1A;
                padding-top: 1px !important;
                padding-left: 1.5rem !important;
            }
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

`

