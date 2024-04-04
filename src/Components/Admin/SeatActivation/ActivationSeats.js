import React, { useState, useEffect } from 'react';
import Styled from "styled-components";
import Colors from "../../../Utilities/Styles/Colors";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import FloorImg from "./../../../Utilities/Images/Floor Plan/29th floor Rev 12122022.jpg";
import { Switch } from 'appkit-react';
import { connect } from 'react-redux';
import {_getSeatlocations, _save} from "../../../Store/Actions/Admin/ActivationAction"
import Pagination from "./../../Shared/Pagination";

const ActivationSeats = ( {props, locationId}) => {

    const { activationData, toActivate } = props

    const [data, setData] = useState(activationData.data)
    // const [selectedSeat, setSelectedSeat] = useState([])
    const [selectedCheck, setSelectedCheck] = useState([])
    const [checkBoxAll, setCheckBoxAll] = useState([])
    const [status, setStatus] = useState('')
    const [deactivateSeat, setDeactivateSeat] = useState([])
    const [activateSeat, setActivateSeat] = useState([])
    // const [searchKey, setSearchKey] = useState('')
    const [submitStatus, setSubmitStatus] = useState(false)

    // only for checkinf of data
    useEffect(() => {
        console.log("activateSeat", activateSeat)
        console.log("deactivateSeat", deactivateSeat)
    }, [activateSeat, deactivateSeat])

    useEffect(() => {
        return console.log("selectedCheck", selectedCheck)
    }, [selectedCheck])
    
    useEffect(() => {
        return console.log("data", data)
    }, [data])

    // useEffect(() => {
    //     props.ACTIVATION_TOACTIVATE({
    //         ...toActivate, 
    //         seatCodes: selectedSeat,
    //         status: status
    //     })  
    // }, [selectedSeat])

    useEffect(() => {
        props.ACTIVATION_TOACTIVATE({
            ...toActivate, 
            seatCodesDeactivate: deactivateSeat,
            seatCodesActivate: activateSeat
        }) 
    }, [deactivateSeat,activateSeat])

    const pageHandler = (page) => {
        let activationData = {
            seat_location_id: locationId,
            page: page
        }
        props._getSeats(activationData)
    }
    
    const handleSwitchChange = (index, seatCode) => (checked ) =>{
        const newData = [ ...data]
        newData[index].status = checked ? '1' : '0';
        if(checked && 
            !activateSeat.includes(seatCode) && 
            !deactivateSeat.includes(seatCode)) {
            setActivateSeat(prevSeatCode => [...prevSeatCode, seatCode])
        } else if (!checked && 
            activateSeat.includes(seatCode) && 
            !deactivateSeat.includes(seatCode)){
            setActivateSeat(prevSelected => prevSelected.filter(item =>item !== seatCode))
            setStatus('')
        } else if (!checked && 
            !activateSeat.includes(seatCode)) {
            setDeactivateSeat(prevSeatCode => [...prevSeatCode, seatCode])
        } else {
            setDeactivateSeat(prevSelected => prevSelected.filter(item =>item !== seatCode)) 
        }
        setData(newData)
    }

    const handleCheckbox = (e) => {
        const value = e.target.value
        const isChecked = e.target.checked;
        if(value === "selectAll") {
            const allSeatCodes = data.map(option => option.code)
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
                status: selectedCheck.includes(seat.code) ? "1" : seat.status
            }))

            // Define a wrapper function to retain the old value and add seat code
            const activateAndUpdate = (oldActivateSeat, newSeatCode) => {
                // Invoke the original setDeactivateSeat with both old and new values
                oldActivateSeat(oldValue => [...oldValue, newSeatCode]);
            };

            // Filter seats to deactivate
            let toActivate = data.filter(seat => {
                // Check if seat code is included in selectedCheck and status is '0'
                return selectedCheck.includes(seat.code) && seat.status === '0';
            });

            // Now deactivate the filtered seats
            toActivate.forEach(seat => {
                if (!deactivateSeat.includes(seat.code)) {
                    activateAndUpdate(setActivateSeat, seat.code);
                } else if (deactivateSeat.includes(seat.code)) {
                    setDeactivateSeat(prevSelected => prevSelected.filter(item =>item !== seat.code))
                }
            });

            // props.ACTIVATION_TOACTIVATE({
            //     ...toActivate, 
            //     seatCodes: selectedSeat,
            //     status: "1"
            // })

            // props.ACTIVATION_TOACTIVATE({
            //     ...toActivate, 
            //     seatCodesActivate: activateSeat
            // })
        } else  {
            updatedData = data.map(seat => ({
                ...seat, 
                status: selectedCheck.includes(seat.code) ? "0" : seat.status
            }))

            const deactivateAndUpdate = (oldDeactivateSeat, newSeatCode) => {
                oldDeactivateSeat(oldValue => [...oldValue, newSeatCode]);
            };

            let toDeactivate = data.filter(seat => {
                return selectedCheck.includes(seat.code) && seat.status === '1';
            });

            toDeactivate.forEach(seat => {
                if (!activateSeat.includes(seat.code)) {
                    deactivateAndUpdate(setDeactivateSeat, seat.code);
                } else if (activateSeat.includes(seat.code)) {
                    setActivateSeat(prevSelected => prevSelected.filter(item =>item !== seat.code)) 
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
        //     seatCodesDeactivate: deactivateSeat
        // })

        
        }

        console.log('PROPS seatCodesDeactivate', deactivateSeat)
        setData(updatedData)
    }

    const searchHandler = (e) => {
    let searchValue = e.target.value
    let searchData = {
        seat_location_id: locationId,
        searchKey: searchValue
    }
    const delayDebounceFn = setTimeout(() => {
        setSubmitStatus(true);
        props._getSeats(searchData)
        .then(res => {
            setSubmitStatus(false);
        })
    }, 1000)
    return () => clearTimeout(delayDebounceFn)

    }

    useEffect(() => {
        setData(activationData.data)
        let setA = new Set()
        let setB = new Set(selectedCheck)
        activationData.data.forEach(obj => {
            setA.add(obj.code)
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
                                value={option.code}
                                onChange={handleCheckbox} 
                                checked={selectedCheck.includes(option.code)}
                            />
                        </div>
                    </td>
                    <td>{option.code}</td>
                    <td>
                        {option.remarks}
                    </td>
                    <td>
                        <Switch
                            checked={option.status === '1'}
                            onChange={handleSwitchChange(index, option.code)}
                            onText="Activated  "
                            offText="Deactivated"
                            value={option.code}
                            
                        />
                    </td>
                </tr>
                )) 
            ) : ("")
        )
    }


    return (
        <MainWrapper className='row mt-4'>
            <div className='col-12 tableTitle'>
                <h3>Select seats you want to activate and deactivate</h3>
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
                            <div className='col-sm-12 col-md-6 text-end activateSeatWrapper'>
                                <button 
                                    className='btn me-2'
                                    onClick={handleActivateBtn}
                                    value={'setToActivate'}
                                    disabled={!selectedCheck.length}
                                >
                                    Set to Activate
                                </button>
                                <button 
                                    className='btn'
                                    onClick={handleActivateBtn}
                                    value={'setToDeactivate'}
                                    disabled={!selectedCheck.length}
                                >
                                    Set to Deactivate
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
                                <th><span>Seat number</span></th>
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
        _save: (data) => dispatch(
            _save(data)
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

    .activateSeatWrapper{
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
            }     
            
            .off {
                background-color: #C52A1A;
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

    .a-toggle .a-toggle-mark{
        .off  { 
            padding-top: 1px !important;
            padding-left: 1.5rem !important;
        }

        .on {
            padding-left: .8rem;
        }
    }

`

