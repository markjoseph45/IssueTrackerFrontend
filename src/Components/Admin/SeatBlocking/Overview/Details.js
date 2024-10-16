import React, { useEffect, useState, useRef }  from 'react'
import { connect } from 'react-redux';
import Styled from 'styled-components'
import Colors from "./../../../../Utilities/Styles/Colors";
import Download from "./../../../../Utilities/Images/Overview/Download.svg"
import TicketOutline from "./../../../../Utilities/Images/Overview/ticket-outline.svg"
import IconsSolidClose from "./../../../../Utilities/Images/Overview/IconsSolidClose.svg"
import DownloadPDF from '../../../Shared/DownloadPDF';
import { _blockingOverview, _cancelBlocking } from '../../../../Store/Actions/Admin/SeatBlockingActions';
import moment from "moment";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'


const mileStone = [
    {
        circle_display: 'check',
        text: 'Request form',
        status: 'active',
    },
    {
        circle_display: "check",
        text: 'Booking confirmed',
        status: 'active',
    },
    {
        circle_display: 3,
        text: 'Completed',
        status: 'inactive',
    }
];

function Details(props) {

    // const {milestone} = props
    // const navigate = useNavigate();

    const { id } = useParams()
    const [errors, setErrors] = useState({})
    const [cancelled, setCancelled] = useState(false)
    const [modal, setModal] = useState(false)
    const [overviewList, setOverviewList] = useState([])
    const [parentHeight, setParentHeight] = useState('auto');
    const [cancelStatus, setCancelStatus] = useState(false)
    const childRef = useRef(null);

    const cancelledHandler = () => {
        const newMileStone = [
            {
                circle_display: 'check',
                text: 'Request form',
                status: 'active',
            },
            {
                circle_display: "xmark",
                text: 'Booking confirmed',
                status: 'cancelled',
            },
            {
                circle_display: 'xmark',
                text: 'Cancelled',
                status: 'cancelled',
            }
        ];
        setCancelled(true)
        return props.MILESTONE_LIST(newMileStone);
    }

    const completedHandler = () => {
        let newMilestone;
        newMilestone = {
            circle_display: 'check',
            text: 'Completed',
            status: 'active',
        };

        let newMile = [...mileStone];
        newMile.pop()
        return props.MILESTONE_LIST([
            ...newMile,
            newMilestone
        ]);
    }

    const handleCustomCalendar = (event) => {
        let date = new Date(event);
        let reqDates = moment(date).format('YYYY-MM-DD');

        // NEW FORMAT FOR UI
        const newDate = new Date(reqDates)
        return newDate.toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'})
    }

    const startDate = handleCustomCalendar(overviewList.startDate)
    const endDate = handleCustomCalendar(overviewList.endDate)
    const handleCancelBlocking = () => {
        toggleModal()
    }
    
    const submitCancelHandler = () => {
        toggleModal()
        setCancelStatus(true)
        props._cancelBlocking({
            seat_blocking_id: id
        })
        .then(res => {
            if(res.data.passed === false) {
                setErrors(res.data.errors);
            } else {

                blockingHandler()

                setCancelled(true)
                setErrors({});
                setCancelStatus(false)
                // props.MILESTONE_LIST([
                //         {
                //             circle_display: 'check',
                //             text: 'Request form',
                //             status: 'active',
                //         },
                //         {
                //             circle_display: 'check',
                //             text: 'Booking confirmed',
                //             status: 'active',
                //         },
                //         {
                //             circle_display: 'xmark',
                //             text: 'Cancelled',
                //             status: 'cancelled',
                //         }
                //     ])
                // return navigate(`/admin/seat_blocking/`)
            }
        })
    }

    const toggleModal = () => {
        setModal(!modal);
    };

    const handleFormatDate = (e) => {
        let date = new Date(e);
        let reqDates = moment(date).format('YYYY-MM-DD');

        const newDate = new Date(reqDates)
        return newDate.toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'})
    }

    if(modal) {
        document.body.classList.add('active-modal')
        } else {
        document.body.classList.remove('active-modal')
    }


    const blockingHandler = () => {
        props._blockingOverview({
            seat_blocking_id: id
        })
            .then(res => {
                setOverviewList(res.data)
                switch (res.data.BookingStatus) {
                    case 'Cancelled':
                        setCancelled(true)
                        return cancelledHandler()
                    case 'Completed':
                        return completedHandler()
                    default:
                        break;
                }
            })
    }

    useEffect(() => {
        props.MILESTONE_LIST(mileStone)
    }, [])

    useEffect(() => {
        blockingHandler();
    }, [])

    useEffect(() => {
        if (childRef.current) {
            setParentHeight(`${childRef.current.offsetHeight}px`);
        }
    }, [overviewList, parentHeight]);

  return (
    <MainWrapper className='container-fluid mb-5'>
        <div className='container'>
            <h3 className='details__header  mb-4'>Booking Details</h3>
            <p className='details__text  mb-5'>Below are the details of the seat blocking, note that the selected seats will not be available for reservation until the completion of the blocking schedule.</p>
            <div id='reservationDetails'>
                <div className='detailsMainWrapper d-block' id='detailsMainWrapper'>
                    <div className="row ReservationDetails">
                        <div className='col-md-10 m-auto'>
                            <div className="box" 
                            >
                                <div className="boxBorder" id='boxBorder' 
                                >
                                    <div className='row RowDownload'>
                                        <div className='col'>
                                            <h5 className='reservationDetails__header'>Reservation details</h5>
                                        </div>
                                        <div className='col text-end DownloadBtnWrapper'>
                                            <DownloadPDF targetElementId={'reservationDetails'}/>
                                            {(cancelled) ? 
                                            (null) 
                                            : 
                                            (<button className='btn me-2' onClick={handleCancelBlocking} >
                                                <img src={IconsSolidClose} alt="" />
                                                <span className='ms-2'>Cancel booking</span>
                                            </button>)}
                                        </div>
                                    </div>
                                </div>
                                <div className="scoop scoop3"></div>
                                <div className="scoop scoop4"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row EmployeeDetails">
                    <div className='col-md-10 m-auto'>
                        <div className="box" style={{height: parentHeight}}>
                            <div className="boxBorder" ref={childRef}>
                                <div className='row RowDownload'>
                                    <div className='row mb-4'>
                                        <div className='col-12'>
                                            {
                                                (cancelStatus) ?
                                                <div className="alert alert-danger cancelledBooking" role="alert">
                                                    <FontAwesomeIcon icon='xmark-circle' className='fa-lg me-2' />
                                                    Booking request has been cancelled.
                                                </div>
                                                :
                                                null
                                            }
                                            
                                            <h5 className='employeeDetails__header'>Seat Blocking details 
                                                  {
                                                      (overviewList.book_status_id === '4') ?
                                                        <span className='text-danger ms-2'>(Cancelled)</span>
                                                        : null
                                                  } 
                                            </h5>
                                        </div>
                                    </div>
                                    <div className='row mb-3'>

                                        <div className='col details__booking-number'>
                                            <div className='details__img-ticket__container'>
                                            <img src={TicketOutline} alt='' className='details__img-ticket'/>
                                            </div>
                                            <div>
                                                <span className='text-gray'>Reservation booking number</span>
                                                <p className='detailValue detailValue--bigtext'>{overviewList.BookingRefNo}</p>
                                            </div>

                                        </div>
                                        <div className='col'>
                                            <div>
                                                <span className='text-gray'>Office Location: </span>
                                                <span className='detailValue'>{overviewList.OfficeName}</span>
                                            </div>

                                            <div>
                                                <span className='text-gray'>Seat Location: </span>
                                                <span className='detailValue'>{overviewList.SeatLocation}</span>  
                                            </div>                                       
                                        </div>
                                    </div>
                                    <div className='details__row row'>
                                        <div className='col'>
                                            <div className='details__reserveTo'>
                                                <div className='details__reserveTo__wrap'>
                                                    <span className='text-gray '>Reserve to</span>
                                                    <p className='detailValue mt-2 details__reserveTo__value'>{overviewList.ReserveTo}</p>
                                                </div>
                                                <div>
                                                    <span className='text-gray'>Seat count's</span>
                                                    <p className='detailValue mt-2'>{overviewList.SeatCount}</p>
                                                </div>
                                            </div>
                                            <div className='details__reserveTo'>
                                                <div className='details__reserveTo__wrap'>
                                                    <span className='text-gray'>Start date</span>
                                                    <p className='detailValue mt-2'>{startDate}</p>
                                                </div>
                                                <div>
                                                    <span className='text-gray'>End date</span>
                                                    <p className='detailValue mt-2'>{endDate}</p>
                                                </div>


                                            </div>
                                        </div>
                                        <div className='col'>
                                            <span className='text-gray'>Assigned admin</span>
                                            <p className='detailValue mt-2'>{overviewList.AssignedAdmin}</p>
                                            <span className='text-gray '>Repeat</span>
                                            <p className='detailValue detailValue--wrap mt-2'><span className='details__repeat '>{overviewList.RepeatType === "No repeat" ? 
                                            (overviewList.RepeatType) 
                                            : 
                                            (overviewList.RepeatType + ":")} </span>
                                            {
                                                ((overviewList.RepeatType === "Custom") ? 
                                                (
                                                    Array.isArray(overviewList.RepeatValue) ? (
                                                        overviewList.RepeatValue.map((repeat, index) => (
                                                            index === overviewList.RepeatValue.length -1 ? handleCustomCalendar(repeat) :
                                                            `${handleCustomCalendar(repeat)}, `
                                                        )).join("")
                                                    ) : ("")
                                                ) 
                                                : 
                                                (
                                                    Array.isArray(overviewList.RepeatValue) ? (
                                                        overviewList.RepeatValue.map((repeat, index) => (
                                                            index === overviewList.RepeatValue.length -1 ? repeat :
                                                            `${repeat}, `
                                                        )).join("")
                                                    ) : ("")
                                                )
                                                )

                                            }
                                            </p>
                                        </div>
                                    </div>
                                    <span className='text-gray'>Seat number</span>
                                    <div className='details__row details__row--seat'>
                                    {Array.isArray(overviewList.SeatNumber) ? (
                                        overviewList.SeatNumber.map((seat, index) => (
                                            <span className='detailValue mt-2 seatNumber' key={index}>{seat}</span>
                                        ))
                                    ) : ("")
                                    }
                                    </div>
                                </div>
                            </div>
                            <div className="scoop scoop1"></div>
                            <div className="scoop scoop2"></div>
                            {/* <div className="scoop scoop3"></div>
                            <div className="scoop scoop4"></div> */}
                        </div>
                    </div>
                </div>
            </div>
            {/* {accordionHandler()} */}
        </div>
        {modal && (
        <div className='modal'>
            <div className="modal__overlay"></div>
            <div className='modal__content'>
                <h5 className='modal__header'>Cancel Blocking<span className='asterisk'>*</span></h5>
                <div>
                    <p><span className='modal__text'>Are you sure you want to cancel this seat blocking record?</span></p>
                </div>
                <div className='modal__btn'>
                    <button 
                        className='modal__close'
                        onClick={toggleModal}>
                            Go back
                    </button>
                    <button 
                        className='modal__confirm btn'
                        onClick={submitCancelHandler}
                        // disabled={isTextareaEmpty}
                    >
                            Proceed
                    </button>
                </div>
            </div>
        </div>
    )}
    </MainWrapper>
  )
}

const mapStateToProps = (state, ownProps) => {
    return {
        // markPresent: state.shared.markPresent,
        milestone: state.shared.milestone_list
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _blockingOverview: (data) => dispatch(
            _blockingOverview(data)
        ),
        _cancelBlocking: (data) => dispatch(
            _cancelBlocking(data)
        ),
        MILESTONE_LIST: (data) => dispatch({
            type: "MILESTONE_LIST",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Details)

const MainWrapper = Styled.div`

.container {
    margin-top: 70px;
}

.text-gray {
    color: #464646;
    opacity: 1;
}
.f16 {
    font-size:16px;
}
.bookingDetails {
    font-family: Arial, Regular;
    font-size: 26px;
    font-weight: 700;
}
.box {
    position: relative;
    overflow: hidden;
}
.boxBorder {
    /* height: 100%; */
    width: 100%;
    position: absolute;
    border: 1px solid ${Colors.gray};
    transition: border 300ms ease;
}
.scoop {
    background: ${Colors.white};
    border: 1px solid ${Colors.gray};
    position: absolute;
    border-radius: 50%;
    height: 40px;
    width: 40px;
    transition: border 300ms ease;
}
.scoop1 {
    left: -20px;
    top: -20px;
}
.scoop2 {
    right: -20px;
    top: -20px;
}
.scoop3 {
    left: -20px;
    bottom: -20px;
}
.scoop4 {
    right: -20px;
    bottom: -20px;
}
.RowDownload{
    padding: 2rem;
    .DownloadBtnWrapper{
        button{
            background: ${Colors.porcelain};
        }
    }
    .cancelledBooking{
        background-color: ${Colors.vistaWhite};
        border: 1px solid ${Colors.redSolid};
        color: ${Colors.redSolid};
    }
}

.details__booking-number {
    display: flex;
    align-items: center;
}

.detailValue {
    font-size: 18px;
    font-family: Arial;
    font-weight:700 ;
    text-wrap: nowrap;

    &--wrap {
        text-wrap: wrap;
    }

    &--bigtext {
        font-size: 24px;
        margin: 0;
    }

}

.details__img-ticket {
    width: 28px;
    height: 28px;
}

.details__img-ticket__container {
    padding-right: 18px;
}



.reservationDetails__header,
.employeeDetails__header, 
.details__header {
        font-size: 24px;
        font-family: Arial, Regular;
        font-weight: 700;
    }
.ReservationDetails{
    @media only screen and (min-width: 600px) {
        .box {
            height: 105px;
        }
    }
    @media only screen and (max-width: 600px) {
        .box {
            height: 150px;
        }
    }
    .RowDownload{
        display: flex;
        align-items: center;
    }
    .boxBorder{
        border-bottom: none;
        border-top-left-radius: 15px;
        border-top-right-radius: 15px;
        background-image: linear-gradient(to right, #ccc 50%, rgba(255, 255, 255, 0) 0%);
        background-position: bottom;
        background-size: 7px 2px;
        background-repeat: repeat-x;
    }
}

.EmployeeDetails{
    @media only screen and (min-width: 600px) {
        .box {
            height: 620px;
        }
    }
    @media only screen and (max-width: 600px) {
        .box {
            height: 350px;
        }
    }
    .boxBorder{
        border-top: none;
        /* border-bottom: none;
        background-image: linear-gradient(to right, #ccc 50%, rgba(255, 255, 255, 0) 0%); */
        background-position: bottom;
        background-size: 7px 2px;
        background-repeat: repeat-x;
        border-bottom-left-radius: 15px;
        border-bottom-right-radius: 15px;
    }
}

.details__row {
    display: flex;

    &--seat {
        flex-wrap: wrap;
        justify-content: flex-start;
        gap: 10px 5px;
        align-content:flex-start;
    }
}

.details__col {
    margin-right: 42px;
}

.details__repeat {
    color: #D04A02;
}

.details__reserveTo {
    display: flex;
}

.details__reserveTo__wrap {
    max-width: 280px;
    width: 100%;
    margin-right: 70px;
}

.seatNumber {
    // width: 200px;
    flex: 0 1 calc(20% - 8px)
}

body.active-modal {
    overflow-y: hidden;
}


.modal {
    width: 100vw;
    height: 100vh;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    position: fixed;
    display: block;

    &__btn {
        display: flex;
        justify-content: space-between;
        margin-top: 40px;
    }

    &__textarea {
        width: 484px;
        height: 126px;
        border: 1px solid #bdbdbd7d;
        border-radius: 4px;
        padding: 12px 14px;
        resize: none;
        // opacity: 0.5;

    }

    &__header {
        font-size: 20px;
        font-weight: bold;
        font-family: Arial;
        margin-bottom:20px;
    }

    &__overlay {
        background: rgba(49,49,49,0.8);
        width: 100vw;
        height: 100vh;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        position: fixed;
    }
    
    &__content {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #FFFFFF;
        padding: 46px;
        border-radius: 8px;
<<<<<<< HEAD
        width: 555px;
=======
        width: 580px;
        // height: 335px;
>>>>>>> 146bec4e931d2bedfd415c46318bd701e8d4a003
        border: 1px solid #707070;
    }

    &__close {
        background: #FFFFFF;
        width: 128px;
        height: 45px;
        color: #464646;
        opacity: 1;
        border: 1px solid #7D7D7D;
        border-radius: 4px;
    }

    &__confirm {
        width: 124px;
        height: 45px;
        background: #D04A02;
        border-radius: 4px;
        // opacity: 1;
        border: 1px solid #C84702;
        color: #FFFFFF;
    }

    &__form {
        position: relative;
    }

    &__text {
        // font-weight: 700;
        margin-bottom: 24px;
    }

    .text-end {
        position: absolute;
        bottom: 3px;
        right: 19px;
    }
}

.asterisk{
    color: ${Colors.grenadier};
}
`

