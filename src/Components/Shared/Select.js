import React, { useState, useEffect } from 'react'
import Sel from 'react-select';
import { connect } from 'react-redux';
import Colors from "./../../Utilities/Styles/Colors";
import { _getSeatCode, _getSeatCodePagination, _getSeatlocations } from '../../Store/Actions/User/SeatActions';
import { _getSeatCodes } from '../../Store/Actions/Admin/SeatBookingActions';
import SelectStyles from "./../../Utilities/Styles/SelectStyles";

const Select = (props) => {

    const { seats, type, activeOffice, seatLocationList, seatBookingData, errors } = props;

    const [seatLocationOptions, setSeatLocationOptions] = useState([])
    const [reqSeatLocation, setReqSeatLocation] = useState('')


    // start handlers
    const seatLocationHandler = (selected) => {
        setReqSeatLocation(selected);
    }
    // end handlers


    // start useEffect
    useEffect(() => {
        if (Object.keys(reqSeatLocation).length){
            let newData = {
                ...seats,
                reqSeatLocation: reqSeatLocation.value,
                seatID: '' // uncomment
            }
            if (type === 'admin') {
                props.SEAT_BOOKING_DATA(newData);
                props._getSeatCodes({
                    reqDate: seatBookingData.reqDate,
                    reqTimeIn: seatBookingData.reqTimeIn,
                    reqTimeOut: seatBookingData.reqTimeOut,
                    seatLocation: reqSeatLocation.value,
                    page: 1
                })
            } else {
                props.SEAT_DATA(newData);
<<<<<<< HEAD
                // props._getSeatCode({
                //     ...newData,
                //     seatlocation: newData.reqSeatLocation
                // }); // uncomment
                // // get seat pagination
                // props._getSeatCodePagination({
                //     ...newData,
                //     seatlocation: newData.reqSeatLocation,
                //     page: 1
                // })
=======
                props._getSeatCode({
                    ...newData,
                    seatlocation: newData.reqSeatLocation
                }); // uncomment
                // get seat pagination
                props._getSeatCodePagination({
                    ...newData,
                    seatlocation: newData.reqSeatLocation,
                    page: 1
                })
>>>>>>> 2983fb0 (bugfix)
            }
        }
    }, [reqSeatLocation])


    useEffect(() => {
        let locationArray = []
        seatLocationList.forEach(item => {
            locationArray.push({ label: item.SeatLocation, value: item.SeatLocation })
        });
        setSeatLocationOptions(locationArray)
    }, [seatLocationList])

    useEffect(() => {
        if (Object.keys(activeOffice).length) {
            setReqSeatLocation("");
            let newData = {
                ...seats,
                reqSeatLocation: '',
                seatID: ''
            }
            if (type === 'admin') {
                props.SEAT_BOOKING_DATA(newData);
            } else {
                props.SEAT_DATA(newData);
                props.SEAT_PAGINATION({})
            }
            props._getSeatlocations(activeOffice.OfficeLoc)
        }
    }, [activeOffice])

return (
<React.Fragment>
    <Sel options={seatLocationOptions}
        placeholder='Select seat location'
        styles={SelectStyles}
        isSearchable={false}
        onChange={seatLocationHandler}
        value={reqSeatLocation}
        isDisabled={!seats.reqDate || !seats.reqTimeIn || !seats.reqTimeOut} 
        />
    <small className='text-danger'>{('reqSeatLocation' in errors) ? errors.reqSeatLocation[0] : null}</small>
</React.Fragment>
)
}

const mapStateToProps = (state, ownProps) => {
    return {
        seatLocationList: state.seats.seatLocationList,
        seatBookingData: state.admin_seats.seatBookingData,
        activeOffice: state.shared.activeOffice,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _getSeatlocations: (data) => dispatch(
            _getSeatlocations(data)
        ),
        _getSeatCodePagination: (data) => dispatch(
            _getSeatCodePagination(data)
        ),
        _getSeatCode: (data) => dispatch(
            _getSeatCode(data)
        ),
        _getSeatCodes: (data) => dispatch(
            _getSeatCodes(data)
        ),
        SEAT_BOOKING_DATA: (data) => dispatch({
            type: "SEAT_BOOKING_DATA",
            payload: data
        }),
        SEAT_DATA: (data) => dispatch({
            type: "SEAT_DATA",
            payload: data
        }),
        SEAT_PAGINATION: (data) => dispatch({
            type: "SEAT_PAGINATION",
            payload: data
        })
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Select)