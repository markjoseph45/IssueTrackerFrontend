import React, { useState, useEffect } from 'react';
import Styled from "styled-components";
import Colors from "./../../../Utilities/Styles/Colors";
import FloorImg from "./../../../Utilities/Images/Floor Plan/29th floor Rev 12122022.jpg";
import Pagination from "./../../Shared/Pagination";
import { _getMeetingRoomsPaginated } from "../../../Store/Actions/User/MeetingActions";

import { connect } from 'react-redux';

const AvailableSeats = (props) => {


    const { room, meetingData, activeOffice } = props;

    const [itemData, setItemData] = useState([])

    const pageHandler = (page) => {
        props._getMeetingRoomsPaginated({
            office_id: activeOffice.office_id,
            page: page
        })
        .then(res => {
            setItemData(res.data)
        })
    }

    const availableSeatsList = () => {
        if (Object.keys(itemData).length) {
            if (itemData.data.length) {
                return itemData.data.map((item, i) => (
                    <tr key={i}>
                        <td>{item.code}</td>
                        <td>{item.description}</td>
                    </tr>
                ));
            }
        }
    }

    useEffect(() => {
        setItemData(room)
    }, [room])


    return (
        <MainWrapper className='row mt-4'>

            {
                (meetingData.meetingRoomID) ?

                    <React.Fragment>
                        <div className='col-12 tableTitle'>
                            <h3>Available meeting room location</h3>
                            <p>Refer below for the available seats based on the selected date and location.</p>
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
                            <Pagination paginationData={itemData} changePage={(page) => pageHandler(page)} />
                        </div>
                        <div className='col'>
                            <div className='floorWrapper'>
                                <img src={FloorImg} alt="" />
                                {/* src={require(`../../../Utilities/Images/Floor Plan/${seatData.reqSeatLocation}.jpg`)} */}
                            </div>
                            {/* <div className='floorName'>
                                <p>29 Floor Segment 1</p>
                            </div> */}
                        </div>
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
`