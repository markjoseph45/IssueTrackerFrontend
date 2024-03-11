import React, { useState, useEffect } from 'react';
import Styled from "styled-components";
import Colors from "./../../../Utilities/Styles/Colors";
import FloorImg from "./../../../Utilities/Images/Floor Plan/29th floor Rev 12122022.jpg";
import Pagination from "./../../Shared/Pagination";
import { _getParkingSlotsPaginate } from "./../../../Store/Actions/User/ParkingAction";
import { connect } from 'react-redux';

const AvailableSeats = (props) => {


    const { slots, parkingData } = props;

    const [slotsData, setSlotsData] = useState([])


    const pageHandler = (page) => {
        props._getParkingSlotsPaginate({
            ...parkingData,
            parkingLocationID: parkingData.parkingLocationID,
            page: page
        })
        .then(res => {
            setSlotsData(res.data)
        })
    }

    const availableSeatsList = () => {
        if (Object.keys(slotsData).length) {
            if (slotsData.data.length) {
                return slotsData.data.map((item, i) => (
                    <tr key={i}>
                        <td>{item.code}</td>
                        <td>{item.desc}</td>
                    </tr>
                ));
            }
        }
    }

    useEffect(() => {
      setSlotsData(slots)
    }, [slots])
    

    return (
        <MainWrapper className='row mt-4'>

            {
                (parkingData.parkingLocationID) ?

                <React.Fragment>
                    <div className='col-12 tableTitle'>
                        <h3>Available parking location</h3>
                        <p>Refer below for the available parking slots based on the selected date and location.</p>
                    </div>
                    <div className='col tableWrapper'>
                        <div className='table-responsive'>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Parking slot</th>
                                        <th>Parking description</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {availableSeatsList()}
                                </tbody>
                            </table>
                        </div>
                        <Pagination paginationData={slotsData} changePage={(page) => pageHandler(page)} />
                    </div>
                    <div className='col'>
                        <div className='floorWrapper'>
                            <img src={FloorImg} alt="" />
                        </div>
                        {/* <div className='floorName'>
                            <p>29 Floor Segment 1</p>
                        </div> */}
                    </div>
                </React.Fragment>

                :

                <React.Fragment>
                    <div className='col-12 tableTitle'>
                        <h3>Available parking slot</h3>
                    </div>
                    <div className='col-12 mt-5 noDisplay'>
                        <p>To view the available parking slot, please select a parking location.</p>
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
        _getParkingSlotsPaginate: (data) => dispatch(
            _getParkingSlotsPaginate(data)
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