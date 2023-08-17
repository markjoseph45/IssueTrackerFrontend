import React, { useEffect, useState } from 'react'
import Styled from 'styled-components';
import { connect } from 'react-redux';
import Download from "./../../Utilities/Images/Homepage/Icons-Outline-Download.svg";
import Colors from "./../../Utilities/Styles/Colors";

const BookingHistory = (props) => {

    const { modalStatus } = props;

    const [show, setShow] = useState(modalStatus);

    useEffect(() => {
        setShow(modalStatus)
    }, [modalStatus])

    const hideModal = () => {
        props.HISTORY_MODAL(false);
    }

    return (
        <MainWrapper className={`modal fade ${show ? 'show d-block' : ''}`} id="exampleModal">
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-body p-4">
                        <div className='contentWrapper'>
                            <div className='row mb-4 d-flex align-items-center'>
                                <div className='col'>
                                    <h4 className='m-0'>Booking History</h4>
                                </div>
                                <div className='col text-end downloadAllWrapper'>
                                    <button className='btn'>
                                        <img src={Download} alt="" className='me-3' />
                                        Download all
                                    </button>
                                </div>
                            </div>
                            <div className='row'>
                                <div className='col'>
                                    <div className='table-responsive'>
                                        <table className="table">
                                            <thead>
                                                <tr>
                                                    <th scope="col">Reference No.</th>
                                                    <th scope="col">Type</th>
                                                    <th scope="col">Date</th>
                                                    <th scope="col">Start time</th>
                                                    <th scope="col">End time</th>
                                                    <th scope="col">Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    (
                                                        Array.from(Array(8), (e, i) => {
                                                            return (
                                                                <tr key={i}>
                                                                    <td>HTKDLAS090</td>
                                                                    <td>Seat</td>
                                                                    <td>
                                                                        <span className='dateWrapper'>26 May 2023</span>
                                                                    </td>
                                                                    <td>0754 AM</td>
                                                                    <td>0754 PM</td>
                                                                    <td>Active</td>
                                                                </tr>
                                                            )
                                                        })
                                                    )
                                                }
                                            </tbody>
                                        </table>
                                    </div>

                                    <div className='closeBtn text-center mt-4'>
                                        <button className='btn' onClick={() => hideModal()}>
                                            Close
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainWrapper>
    )
}

const mapStateToProps = (state, ownProps) => {
    return {
        modalStatus: state.history.modalStatus,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        HISTORY_MODAL: (data) => dispatch({
            type: "HISTORY_MODAL",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(BookingHistory)

const MainWrapper = Styled.div`
    background-color: rgba(0, 0, 0, .5);
    padding: 20px;
    table{
        thead{
            height: 50px;
            th{
                background: ${Colors.aquaHaze};
                vertical-align: middle;
                font-weight: 600;
            }
        }
        tbody{
            tr{
                height: 49px;
                td{
                    vertical-align: middle;
                    .dateWrapper{
                        background: ${Colors.softPeach};
                        border-radius: 17px;
                        padding: 8px 10px;
                    }
                }
            }
        }
    }
    .closeBtn{
        button{
            width: 100px;
            background: ${Colors.platinum};
            height: 40px;
            border-radius: 4px;
        }
    }
    .downloadAllWrapper{
        button{
            background: ${Colors.grenadier};
            color: ${Colors.white};
            width: 165px;
            width: 165px;
            height: 40px;
            border-radius: 4px;
        }
    }
`