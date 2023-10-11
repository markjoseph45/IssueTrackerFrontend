import React, { useEffect } from 'react'
import { connect } from 'react-redux';
import { _getPosition } from '../../Store/Actions/User/OverviewActions';


const LocationTracker = (props) => {

    const { timeDetails, timeLabel } = props;

    const locatePosition = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(showPosition, showError);
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    }

    const showPosition = (position) => {
        props._getPosition({
            lat: position.coords.latitude,
            lon: position.coords.longitude
        })
            .then(res => {
                let location = '';
                if (res.data.hasOwnProperty('error')) {
                    location = 'Error on finding location.'
                } else {
                    location = res.data.display_name
                }
                props.TIME_DETAILS({
                    label: timeLabel,
                    date: new Date(),
                    location: location
                })
            })
    }

    const showError = (error) => {
        let errorText = '';
        switch (error.code) {
            case error.PERMISSION_DENIED:
                errorText = "User denied the request for Geolocation."
                break;
            case error.POSITION_UNAVAILABLE:
                errorText = "Location information is unavailable."
                break;
            case error.TIMEOUT:
                errorText = "The request to get user location timed out."
                break;
            case error.UNKNOWN_ERROR:
                errorText = "An unknown error occurred."
                break;
            default:
                errorText = "Error on finding location."
                break;
        }
        props.TIME_DETAILS({
            label: timeLabel,
            date: new Date(),
            location: errorText
        })
    }


    useEffect(() => {
      locatePosition();
    }, [])

}

const mapStateToProps = (state, ownProps) => {
    return {
        timeDetails: state.seats.timeDetails,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _getPosition: (data) => dispatch(
            _getPosition(data)
        ),
        TIME_DETAILS: (data) => dispatch({
            type: "TIME_DETAILS",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(LocationTracker)