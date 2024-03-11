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
    console.log('Location ID: ', locationId)

    const { activationData, toActivate } = props

    const [data, setData] = useState(activationData.data)
    const [selectedSeat, setSelectedSeat] = useState([])
    const [status, setStatus] = useState('')


    
    // only for checkinf of data
    useEffect(() => {
        return console.log("selectedSeat", selectedSeat)
        
    }, [selectedSeat])
    

    useEffect(() => {
        props.ACTIVATION_TOACTIVATE({
            ...toActivate, 
            seatCodes: selectedSeat,
            status: status
        })  
    }, [selectedSeat])

    const pageHandler = (page) => {
        let activationData = {
            seat_location_id: locationId,
            page: page
        }
        props._getSeats(activationData)
    }
     
    const handleSwitchChange = (index, seatCode) => (checked ) =>{
        console.log(checked)
        const newData = [ ...data]
        newData[index].status = checked ? '1' : '0';

        if(checked && !selectedSeat.includes(seatCode)) {
            setSelectedSeat(prevSeatCode => [...prevSeatCode, seatCode])
            setStatus('1')
        } else if (!checked && selectedSeat.includes(seatCode)) {
            setSelectedSeat(prevSelected => prevSelected.filter(item =>item !== seatCode))
            setStatus('')
        } else if (!checked && !selectedSeat.includes(seatCode)){
            setSelectedSeat(prevSeatCode => [...prevSeatCode, seatCode])
            setStatus('0')
        } else {
            setSelectedSeat(prevSelected => prevSelected.filter(item =>item !== seatCode))
            setStatus('')
        }

        setData(newData)
    }

    const handleCheckbox = (e) => {
        console.log(e.target.value)
        const value = e.target.value
        const isChecked = e.target.checked;
        if (isChecked) {
            setSelectedSeat(prevSelected => [...prevSelected, value])            
        } else {
            setSelectedSeat(prevSelected => prevSelected.filter(item =>item !== value))
        }
    }

    const handleActivateBtn = (e) => {
        const btnAction = e.target.value
        let updatedData = data

        if(btnAction === 'setToActivate') {
            console.log(btnAction)
            updatedData = data.map(seat => ({
                ...seat, 
                status: selectedSeat.includes(seat.code) ? "1" : seat.status
            }))
            props.ACTIVATION_TOACTIVATE({
                ...toActivate, 
                seatCodes: selectedSeat,
                status: "1"
            })

        } else  {
            console.log(btnAction)
            updatedData = data.map(seat => ({
                ...seat, 
                status: selectedSeat.includes(seat.code) ? "0" : seat.status
            }))
            props.ACTIVATION_TOACTIVATE({
                ...toActivate, 
                seatCodes: selectedSeat,
                status: "0"
            })
        }
        setData(updatedData)
    }

    useEffect(() => {
        setData(activationData.data)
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
                            offText="Deactivate"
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
                            <div className='col-sm-12 col-md-6 searchWrapper'>
                                <div className="input-group">
                                    <span className="input-group-text" >
                                        <FontAwesomeIcon icon='search' />
                                    </span>
                                    <input type="text" className="form-control" placeholder="Search for seat no." />
                                </div>
                            </div>
                            <div className='col-sm-12 col-md-6 text-end activateSeatWrapper'>
                                <button 
                                    className='btn me-2'
                                    onClick={handleActivateBtn}
                                    value={'setToActivate'}
                                    
                                >
                                    Set to activate
                                </button>
                                <button 
                                    className='btn'
                                    onClick={handleActivateBtn}
                                    value={'setToDeactivate'}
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
                                        <input className="form-check-input" type="checkbox" id="inlineCheckbox1" value="option1" />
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
                {/* <div className='row'>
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
                </div> */}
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
        // seatBookingData: state.admin_seats.seatBookingData,
        // seatLocationList: state.seats.seatLocationList,
        // activeOffice: state.shared.activeOffice,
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


`

