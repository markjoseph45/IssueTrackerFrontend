import React, { useState, useEffect } from 'react';
import Styled from "styled-components";
import Colors from "./../../../Utilities/Styles/Colors";
import FloorImg from "./../../../Utilities/Images/Floor Plan/29th floor Rev 12122022.jpg";
import Pagination from "./../../Shared/Pagination";
import { _getMeetingRoomsPaginated } from "../../../Store/Actions/User/MeetingActions";
import Magnify from "./../../../Utilities/Images/Homepage/search-fill.svg";
import Minus from "./../../../Utilities/Images/Homepage/minus-fill.svg";
import Plus from "./../../../Utilities/Images/Homepage/plus-fill.svg";
import { connect } from 'react-redux';

const AvailableSeats = (props) => {


    const { room, meetingData, activeOffice, meetingRoomLocation, avLoading } = props;

    const [itemData, setItemData] = useState([])

    const pageHandler = (page) => {
        props._getMeetingRoomsPaginated({
            ...meetingData,
            page: page
        })
        .then(res => {
            setItemData(res.data)
        })
    }

    const availableSeatsList = () => {

        if (avLoading) {
            return (
                <tr>
                    <td colSpan={2}>
                        <p className='text-dark fw-bold fst-italic pt-2'>Loading...</p>
                    </td>
                </tr>
            )
        }

        if (Object.keys(itemData).length) {
            if (itemData.data.length) {
                return itemData.data.map((item, i) => (
                    <tr key={i}>
                        <td>{item.code}</td>
                        <td>{item.description} <span className="capacity">(capacity: {item.capacity} pax)</span></td>
                    </tr>
                ));
            } else {
                return (
                    <tr>
                        <td colSpan={2}>
                            <p className='text-danger fw-bold text-center pt-2'>No available meeting room.</p>
                        </td>
                    </tr>
                )
            }
        }
    }

    useEffect(() => {
        props._getMeetingRoomsPaginated({
            ...meetingData,
            page: 1
        })
        .then(res => {
            setItemData(res.data)
        })
    }, [meetingData.reqTimeOut])
    

    useEffect(() => {
        setItemData(room)
    }, [room])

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

    const imageHandler = () => {
        try {
            return require(`../../../Utilities/Images/Floor Plan/${meetingRoomLocation.label}.jpg`);
        } catch (error) {
            return null;
        }
    }

    return (
        <MainWrapper className='row mt-4'>

            {
                (meetingData.reqTimeOut) ?

                    <React.Fragment>
                        <div className='col-12 tableTitle'>
                            <h3>Available meeting room</h3>
                            <p>Refer below for the available meeting rooms based on the selected date and location.</p>
                        </div>
                        <div className='col tableWrapper'>
                            <div className='table-responsive'>
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>Meeting room</th>
                                            <th>Meeting room description</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {availableSeatsList()}
                                    </tbody>
                                </table>
                            </div>
                            {
                                (!avLoading) ?
                                    <Pagination paginationData={itemData} changePage={(page) => pageHandler(page)} />
                                    : null
                            }
                        </div>
                        {(meetingData.meetingRoomID) ? (                        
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
                                    src={imageHandler()}
                                    alt="floor plan" 
                                    className='floor__img'/>
                                </div>
                            </div>
                            <div className='floorName'>
                                <p>{meetingRoomLocation.label}</p>
                            </div>
                        </div>) : (<div className='col'></div>)}

                    </React.Fragment>

                    :

                    <React.Fragment>
                        <div className='col-12 tableTitle'>
                            <h3>Available meeting room</h3>
                        </div>
                        <div className='col-12 mt-5 noDisplay'>
                            <p>To view the available meeting rooms, please select an office location, date and time.</p>
                        </div>
                    </React.Fragment>
            }

        </MainWrapper>
    )
}



const mapStateToProps = (state, ownProps) => {
    return {
        activeOffice: state.shared.activeOffice,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _getMeetingRoomsPaginated: (data) => dispatch(
            _getMeetingRoomsPaginated(data)
        ),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(AvailableSeats)



const MainWrapper = Styled.div`
    .capacity{
        /* color: ${Colors.muted} */
    }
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
                background-color: ${Colors.grenadier};;
                color: ${Colors.white};
            }
            .page-link{
                border: none;
                border-radius: 50%;
                color: ${Colors.mediumGrey};
                font-size: 13px;
                &.disabled{
                    background: ${Colors.gainsboroSolid}; !important;
                }
            }
            .arrowsLink{
                background: ${Colors.blackCow};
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
    .noDisplay{
        p{
            text-align: center;
            font-weight: 700;
            font-size: 18px;
            color: ${Colors.blackCow};
        }
    }

    .floorWrapper{
        position: relative;
        max-width: 615px;
        /* height: 561px; */
        // overflow: hidden;

        .floor__img-wrapper{
            width: 100%;
            /* height: 561px; */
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
