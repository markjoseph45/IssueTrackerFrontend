import React, { useEffect, useState, useRef } from 'react'
import Styled from 'styled-components';
import { connect } from 'react-redux';
import Download from "./../../Utilities/Images/Homepage/Icons-Outline-Download.svg";
import Colors from "./../../Utilities/Styles/Colors";
import { _userGetBookingHistory, _userDownloadBookingHistory } from '../../Store/Actions/User/SeatActions';
import { _adminGetBookingHistory, _adminDownloadBookingHistory } from '../../Store/Actions/Admin/SeatBookingActions';
import Select from 'react-select'
import { CalendarPicker } from 'appkit-react-datepicker';
import moment from "moment";
import { useNavigate } from "react-router-dom";
import Pagination from "./Pagination";
import { checkUserRole, checkUser, LnEAdmins } from "./../Security/AuthUser";
import DownloadExcel from "./DownloadExcel"

let typeOptions = [
    { value: 1, label: 'All types' },
    { value: 2, label: 'Seat' },
    { value: 3, label: 'Meeting room' },
    { value: 4, label: 'Parking' }
]

if (checkUserRole([1, 3]) && !LnEAdmins().includes(checkUser().employee_code)) {
    typeOptions = [
        ...typeOptions,
        { value: 5, label: 'Admin Seat Booking' }
    ]
}

if (checkUserRole([1]) && !LnEAdmins().includes(checkUser().employee_code)) {
    typeOptions = [
        ...typeOptions,
        { value: 6, label: 'Seat Blocking' }
    ]
}

let searchType = { value: 1, label: 'All types' };
if (checkUser()){
    if (checkUser().Group === 'BWN') {
        typeOptions = [
            { value: 3, label: 'Meeting room' }
        ];
        searchType = { value: 3, label: 'Meeting room' };
    }
}



const BookingHistory = (props) => {

    const { modalStatus, historyList } = props;

    const navigate = useNavigate();
    const calendarRef = useRef(null);
    const [show, setShow] = useState(modalStatus);
    const [loading, setLoading] = useState(false)
    const [historyParams, setHistoryParams] = useState({
        searchType: searchType,
        searchDate: null
    });


    const hideModal = () => { 
        // clear calendar picker
        if (calendarRef.current) {
            calendarRef.current.clearValue();
        }
        props.HISTORY_MODAL(false);
    }

    const selectStyles = {
        control: (provided, state) => ({
            ...provided,
            background: Colors.white,
            borderColor: Colors.cottonSeed,
            minHeight: '45px',
            height: '45px',
            boxShadow: 'none',
            '&:hover': {
                borderColor: Colors.cottonSeed
            }
        }),
        indicatorSeparator: state => ({
            display: 'none',
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected ? Colors.grenadier : Colors.white,
        }),
    };

    

    const tableList = () => {

        if(loading){
            return (
                <tr>
                    <td colSpan={6} className='text-center'>
                        <strong className='text-dark fst-italic'>Loading...</strong>
                    </td>
                </tr>
            )
        }

        if (Object.keys(historyList).length){
            if (historyList.data.length){
                return historyList.data.map((item, i) => (
                    <tr key={i} className='trWrapper' onClick={() => historyOverviewHandler(item)}>
                        <td>{item.BookingRefNo}</td>
                        <td>{item.BookingTypeDesc}</td>
                        <td>{item.ReqDate}</td>
                        <td>{(item.ReqTimeIn) ? moment(`${item.ReqDate} ${item.ReqTimeIn}`).format('hh:mm A') : '-'}</td>
                        <td>{(item.ReqTimeOUt) ? moment(`${item.ReqDate} ${item.ReqTimeOUt}`).format('hh:mm A') : '-'}</td>
                        <td>{item.BookingStatus}</td>
                    </tr>
                ));
            }else{
                return (
                    <tr>
                        <td colSpan={6} className='text-center'>
                            <strong className='text-danger'>No results found.</strong>
                        </td>
                    </tr>
                )
            }
        }
    }



    const historyOverviewHandler = (item) => {
        hideModal()
        if (item.BookingType === 'SBL'){
            // return navigate(`/admin/seat_blocking/overview/${item.seat_blocking_id}`)
            return window.location.href = `/admin/seat_blocking/overview/${item.seat_blocking_id}`;
        }else if (item.BookingType === 'STB' && checkUserRole([1, 3])) {
            // return navigate(`/admin/seat_booking/overview/${item.booking_id}`)
            if (item.employee_code === checkUser().employee_code){
                return window.location.href = `/user/seat_booking/overview/${item.all_booking_id}`;
            }else{
                return window.location.href = `/admin/seat_booking/overview/${item.booking_id}`;
            }
        }else{
            // return navigate(`/user/history_booking/overview/${item.BookingType}/${item.all_booking_id}`)
            // return navigate(`/user/seat_booking/overview/${item.all_booking_id}`)
            return window.location.href = `/user/seat_booking/overview/${item.all_booking_id}`;
        }
    }


    const dateHandler = (e) => {
        var date = new Date(e);
        if(date.toString() === 'Thu Jan 01 1970 08:00:00 GMT+0800 (China Standard Time)') {
            setHistoryParams({
                ...historyParams,
                searchDate: null
            })
        } else {
            setHistoryParams({
                ...historyParams,
                searchDate: moment(date).format('YYYY-MM-DD')
            })
        }
    }

    const pageHandler = (page) => {

        let user = JSON.parse(localStorage.getItem('user'));
        let adminAccess = user.roles.find(obj => obj.id === 1 || obj.id === 3);

        let data = {
            searchDate: historyParams.searchDate,
            searchType: historyParams.searchType.value,
            page: page
        };
        setLoading(true);
        if (adminAccess){
            props._adminGetBookingHistory(data)
            .then(res => {
                setLoading(false);
            })
            props._adminDownloadBookingHistory(data)
        }else{
            props._userGetBookingHistory(data)
            .then(res => {
                setLoading(false);
            })
            props._userDownloadBookingHistory(data)
        }
        // props._getBookingHistory()
    }

    const searchTypeHandler = (selected) => {
        setHistoryParams({
            ...historyParams,
            searchType: selected
        });
    }


    const bookingTypeDisplay = () => {
        if (checkUser()) {
            if (checkUser().Group === 'BWN') {
                return (
                    <div className='text-end'>
                        <button className='btn bruneiBtn'>
                            Meeting room
                        </button>
                    </div>
                )
            }
        }

        return (
            <Select options={typeOptions}
                placeholder='Select type'
                styles={selectStyles}
                isSearchable={false}
                value={historyParams.searchType}
                onChange={searchTypeHandler}
            />
        )
    }

    useEffect(() => {
        setShow(modalStatus)
        if (modalStatus) {
            setHistoryParams({
                searchType: searchType,
                searchDate: null
            })
        }
    }, [modalStatus])

    useEffect(() => {
        pageHandler(1)
    }, [historyParams])

    return (
        <MainWrapper className={`mainWrap modal fade ${show ? 'show d-block' : ''}`}>
            <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
                <div className="modal-content">
                    <div className="modal-body p-4">
                        <div className='contentWrapper'>
                            <div className='row mb-4 d-flex align-items-center '>
                                <div className='col-10'>
                                    
                                    <div className='row'>
                                        <div className='col-xs-12 col-sm-4 d-flex align-items-center mb-2 mb-sm-0'>
                                            <h4 className='m-0'>Booking History</h4>
                                        </div>
                                        <div className='col-xs-12 col-sm-3 mb-2 mb-sm-0'>

                                            {
                                                bookingTypeDisplay()
                                            }
                                            
                                        </div>
                                        <div className='col-xs-12 col-sm-3 datePickerWrapper'>
                                            <CalendarPicker 
                                            format="mm/dd/yyyy" 
                                            placeholder="MM/DD/YYYY" 
                                            editable
                                            onChange={dateHandler}
                                            ref={calendarRef} />
                                        </div>
                                    </div>
                                    

                                </div>
                                <div className='col-xs-12 col-sm-2 text-md-end mt-2 mt-sm-0 downloadAllWrapper'>
                                    <DownloadExcel 
                                    props={props}
                                    title={'Reservation_Management_System(Booking History)'}
                                    />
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
                                                {tableList()}
                                            </tbody>
                                        </table>
                                    </div>

                                </div>
                            </div>

                            <Pagination paginationData={historyList} changePage={(page) => pageHandler(page)}/>

                            <div className='row'>
                                <div className='col closeBtn text-center mt-4'>
                                    <button className='btn' onClick={hideModal}>
                                        Close
                                    </button>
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
        modalStatus: state.shared.modalStatus,
        historyList: state.shared.historyList,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        HISTORY_MODAL: (data) => dispatch({
            type: "HISTORY_MODAL",
            payload: data
        }),
        HISTORY_LISTDOWNLOAD: (data) => dispatch({
            type: "HISTORY_LISTDOWNLOAD",
            payload: data
        }),
        _adminGetBookingHistory: (data) => dispatch(
            _adminGetBookingHistory(data)
        ),
        _adminDownloadBookingHistory: (data) => dispatch(
            _adminDownloadBookingHistory(data)
        ),
        _userGetBookingHistory: (data) => dispatch(
            _userGetBookingHistory(data)
        ),
        _userDownloadBookingHistory: (data) => dispatch(
            _userDownloadBookingHistory(data)
        ),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(BookingHistory)

const MainWrapper = Styled.div`
    z-index: 9999;
    background-color: rgba(0, 0, 0, .5);
    padding: 20px;
    .bruneiBtn{
        background-color: ${Colors.platinumSolid};
        border: 1px solid ${Colors.gainsboroSolid};
        height: 45px;
    }
    .datePickerWrapper{
        .a-calendar{
            height: 45px;
            .react-date-picker{
                width: 100%;
                height: 45px;
                .a-date-picker-header{
                    width: 100%;
                    height: 45px !important;
                    .a-date-picker-header-date-input{
                        &.open{
                            box-shadow: none;
                        }
                    }
                }
                .a-date-picker-header-date-input{
                    height: 45px;
                    background: ${Colors.white};
                    border-radius: 4px;
                    border: 1px solid ${Colors.cottonSeed};
                    padding-left: 35px;
                    &:focus{
                        box-shadow: none;
                    }
                }
                .a-calender-picker-button{
                    right: initial;
                    bottom: 35%;
                    left: 10px;
                    span{
                        color: ${Colors.grenadier};
                    }
                }
            }
        }
    }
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
                &.trWrapper{
                    &:hover{
                        cursor: pointer;
                    }
                }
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

    .m-0 {
        font-weight: bold;
    }

    .modal-dialog {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%)!important;
        width: 1184px;
    }

    @media only screen and (max-width: 600px) {
        &.mainWrap{
            .modal-dialog{
                width: 100%;
                margin: auto;
            }
        }
    }
`