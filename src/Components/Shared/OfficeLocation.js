import React, { useState, useEffect, useRef } from 'react'
import Styled from "styled-components";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import OutlineBldg from "./../../Utilities/Images/Homepage/OutlineBldg.png";
import Colors from "./../../Utilities/Styles/Colors";
import { connect } from 'react-redux';
import { _getOffices } from "./../../Store/Actions/User/SeatActions";




const OfficeLocation = (props) => {

    const { officeList, activeOffice, seatData, seatBookingData, type, booking_type, locationMenu } = props;

    const [locationMenuActive, setLocationMenuActive] = useState('');

    useEffect(() => {
        console.log(locationMenu)
        switch(locationMenu) {
            case "parking":
                setLocationMenuActive("slots")
                break;
            case "meeting":
                setLocationMenuActive("rooms")
                break;
            default:
               setLocationMenuActive("seats")
          }
    }, [locationMenu])

    // if(locationMenu) {
    //     switch(locationMenu) {
    //         case "Parking":
    //             setLocationMenuActive("parking slots")
    //             break;
    //         case "meeting":
    //             setLocationMenuActive("meeting rooms")
    //             break;
    //         default:
    //             setLocationMenuActive("seats")
    //     }
    // }


    console.log(locationMenu)
    const scrollRef = useRef(0);

    const [scroll, setScroll] = useState(true);
    const [scrollValue, setScrollValue] = useState(0);

useEffect(() => {
    if (scrollRef.current) {

        if ((officeList.length * 254) > scrollRef.current.offsetWidth) {
            setScroll(true)
        } else {
            setScroll(false)
        }
    }
}, [officeList.length])

// const handleScroll = (scrollOffset) => {
//     const maxScroll = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
//     const currentScroll = scrollRef.current.scrollLeft;
//     const newScroll = currentScroll + scrollOffset;



//     // scrollRef.current.scrollLeft += scrollOffset;
//     // console.log(maxScroll)
//     // console.log(scrollRef.current.scrollLeft)

//     // if (scrollRef.current.scrollLeft === maxScroll) {
//     //     setScroll(false); // Set the scroll state to true
//     // } else  {
//     //     setScroll(true); 
//     // }
//     // setScrollValue(scrollRef.current.scrollLeft += scrollOffset)

//     scrollRef.current.scrollTo({
//         left: newScroll,
//         behavior: 'smooth'
//     });

//     if (newScroll === maxScroll) {
//         setScroll(false)
//     } else {
//         setScroll(true)
//     }
//     setScrollValue(newScroll)

// };

const handleScroll = (scrollOffset) => {
    const maxScroll = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
    const currentScroll = scrollRef.current.scrollLeft;
    const newScroll = currentScroll + scrollOffset;

    // Smooth scroll animation
    scrollRef.current.scrollTo({
        left: newScroll,
        behavior: 'smooth'
    });

    if (newScroll === maxScroll) {
        setScroll(false); // Set the scroll state to true
    } else {
        setScroll(true);
    }
    setScrollValue(newScroll);
};

    useEffect(() => {
    console.log(scroll)
    }, [scroll])

    const officeHandler = (item) => {
        props.ACTIVE_OFFICE(item)
        console.log(type)
        if(type === 'admin'){
            props.SEAT_BOOKING_DATA({
                ...seatBookingData,
                reqOffice: item.OfficeName // uncomment
            })
        }else{
            props.SEAT_DATA({
                ...seatData,
                reqOffice: item.OfficeName // uncomment
            })
        }
        
    }

    useEffect(() => {
      props._getOffices({
        booking_type: booking_type
      });
    }, [])

    useEffect(() => {
        props.ACTIVE_OFFICE({})
        props.OFFICE_LIST([])
    }, [])

    const OfficeList = () => {
        
        
        return officeList.map((item, i) => (
            <div className={`card ${activeOffice.OfficeName === item.OfficeName ? 'active' : ''}`} key={i}
            onClick={() => officeHandler(item)}>
                <div className='card-body'>
                    <div className='row'>
                        <FontAwesomeIcon icon='check' className={`checkedOfficeIcon ${activeOffice.OfficeName === item.OfficeName ? '' : 'd-none'}`} />
                        <div className='col-2'>
                            <img src={OutlineBldg} alt="" sizes="" srcSet="" />
                        </div>
                        <div className='col text-start'>
                            <strong>{ item.OfficeName }</strong>
                            <small className='d-block'><b>{ item.AvailSeats }</b> available {locationMenuActive}</small>
                        </div>
                    </div>
                </div>
            </div>
        ));
    }

    return (
            <MainWrapper className='row'>
                <div className='col-12'>
                    <div className='tab-content'>
                        <p className='text-start titleLabel'>Available office location</p>
                        <div className='d-flex align-items-center'>
                            <div className='me-3'>
                                <button className='btn arrowBtn arrowBtn__left'
                                    id='arrowBtn__left'
                                    disabled={!scrollRef.current || scrollRef.current.scrollLeft === 0}
                                    onClick={() => handleScroll(-250)}
                                    >
                                    <FontAwesomeIcon icon='angle-left' />
                                </button>
                            </div>
                            <div className='d-flex gap-3 menuOffice' ref={scrollRef}>
                                {OfficeList()}
                            </div>
                            <div className='ms-3'>
                                <button 
                                className='btn arrowBtn arrowBtn__right'
                                disabled={!scrollRef.current || !scroll}
                                onClick={() => handleScroll(+250)}
                                >
                                    <FontAwesomeIcon icon='angle-right' />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </MainWrapper>
    )
}


const mapStateToProps = (state, ownProps) => {
    return {
        officeList: state.shared.officeList,
        activeOffice: state.shared.activeOffice,
        seatData: state.seats.seatData,
        seatBookingData: state.admin_seats.seatBookingData,
        locationMenu: state.shared.activeMenu,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _getOffices: (data) => dispatch(
            _getOffices(data)
        ),
        ACTIVE_OFFICE: (data) => dispatch({
            type: "ACTIVE_OFFICE",
            payload: data
        }),
        SEAT_DATA: (data) => dispatch({
            type: "SEAT_DATA",
            payload: data
        }),
        SEAT_BOOKING_DATA: (data) => dispatch({
            type: "SEAT_BOOKING_DATA",
            payload: data
        }),
        OFFICE_LIST: (data) => dispatch({
            type: "OFFICE_LIST",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(OfficeLocation)





const MainWrapper = Styled.div`
    .tab-content{
        background: ${Colors.white};
        padding: 2rem;
        border: 1px solid ${Colors.platinumSolid};
        border-top: none;
        border-bottom-left-radius: 5px;
        border-bottom-right-radius: 5px;
        border-top-right-radius: 5px;
        .titleLabel{
            font-weight: 600;
            color: ${Colors.charlestonGreen};
        }
    }

    div{

        &.active{
            border: 1px solid ${Colors.darkPastelRed} !important;
        }
    }

    .checkedOfficeIcon{
        background: ${Colors.darkPastelRed};
        position: absolute;
        width: 20px;
        height: 18px;
        left: 0;
        top: 0;
        font-size: 15px;
        padding: 2px;
        color: ${Colors.white};
    }

    .card{
        min-width: 16rem;
        border: 1px solid ${Colors.gray};
        background: ${Colors.white};
        border-radius: 4px;
        &:hover{
            cursor: pointer;
        }
    }
    
    .arrowBtn{
        border-radius: 50%;
        padding: 2px 10px;
        background: ${Colors.blackCow};
        color: ${Colors.white};

        &:disabled {
            background: ${Colors.gainsboroSolid};
        } 
    }

    .menuOffice{
        width: 100%;
        overflow: hidden;
        scroll-behavior: smooth;
        margin-right: 2px;
    }
`

