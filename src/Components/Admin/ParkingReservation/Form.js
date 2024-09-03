import React, { useState} from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import Squares from "./../../../Utilities/Images/Homepage/Squares.svg";
import ParkingAccess from "./ParkingAccess";
import { _getSearchUser, _save } from "./../../../Store/Actions/Admin/ParkingReservationAction";
import { connect } from 'react-redux';
import { Alert, } from 'appkit-react';


const Form = (props) => {

    const {searchEmployeeData, accessData} = props

   const [modal, setModal] = useState(false)
   const [modalCancel, setModalCancel] = useState(false)
   const [showAlert, setShowAlert] = useState(false)
   const [errors, setErrors] = useState({});
   const [submitStatus, setSubmitStatus] = useState(false)

    
   const toggleModal = (btnType) => {
        if (btnType === 'cancel') {
            return setModalCancel(!modalCancel);
        } else {
            return setModal(!modal);
        }
        
    };

    const cancelHandler = () => {
        window.location.reload()
    }

    const submitHandler = () => {
        setSubmitStatus(true)
        props._save({ParkingData: accessData})
        .then( res => {
            if(res.data.passed === false) {
                setErrors(res.data.errors);
            } else {          
                setErrors({});
                setModal(!modal);
                handleAlert()
            }
        }
        )
    }

    // Alert
    const handleAlert = () => {
        setShowAlert(true)
        setTimeout(() => {
            setShowAlert(false)
            window.location.reload(false);
        }, 5000)
    }

    

    return (
        <MainWrapper className='container-fluid'>
            <img src={Squares} alt="" className='SquareImg' />
            <div className='container'>
                <div className='formWrapper'>
                    <div className='row formHeader'>
                        <div className='col mt-5'>
                            <h4>Parking reservation access</h4>
                            <p>
                            This module will handle the process of providing parking reservation permission to staffs
                            </p>
                        </div>
                    </div>

                    <div className='formContent mt-4'>
                        <ParkingAccess />
                    </div>
                    <div className='row submitBtn mt-5'>
                        <div className='col text-end'>
                            <button 
                            type='button' 
                            className='btn btn-inline cancelBtn'
                            disabled={!Object.keys(accessData).length}
                            onClick={() => toggleModal('cancel')}>
                                Cancel
                            </button>
                            <button 
                            disabled={!Object.keys(accessData).length}
                            type='button' 
                            className='btn btn-inline saveBtn' 
                            onClick={() => toggleModal('')}>
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* submit confirmation modal */}
            {modal ? 
                (<div className='modal'>
                    <div className='modal__overlay' ></div>
                    <div className='modal__content'>
                        <h3 className='modal__header'>Parking reservation access confirmation</h3>
                        <div className='modan__text' >
                            Are you sure you want to proceed with the updates for the shared transponder or parking access?
                        </div>
                        <div className='modal__btn'>
                            <button 
                                className='modal__close'
                                onClick={() => toggleModal('')}
                            >
                                Go back
                            </button>
                            <button 
                                className='modal__confirm btn'
                                onClick={submitHandler}
                                disabled={submitStatus}
                            >
                            {(submitStatus) ? <span className="spinner-border spinner-border-sm me-2"></span> : null}
                                    Proceed
                            </button>
                        </div>
                    </div>
                </div>) : ""
            }

            {/* cancel confirmation modal */}
            {modalCancel ? 
                (<div className='modal'>
                    <div className='modal__overlay'></div>
                    <div className='modal__content'>
                        <h3 className='modal__header'>Parking reservation access confirmation</h3>
                        <div className='modan__text' >
                        All fields will reset, are you sure you want to cancel all search results and updates made for the staff reservation access?
                        </div>
                        <div className='modal__btn'>
                    <button 
                        className='modal__close'
                        onClick={() => toggleModal('cancel')}
                    >
                        Go back
                    </button>
                    <button 
                        className='modal__confirm btn'
                        onClick={cancelHandler}
                    >
                            Proceed
                    </button>
                </div>
                    </div>
                </div>) : ""
            }
            {/* alert - confirmation pop-up */}       
            {showAlert && 
                <div className='alert'>
                    <div className='alert__overlay'></div>
                    <div className='alert__content'>
                        <Alert
                            className="a-example-alert"
                            duration={5}
                            message={'You have successfully updated the shared transponder or parking access for the selected staffs.'}
                            icon={<span className="appkiticon icon-circle-checkmark-fill" style={{fontSize: "22px"}}></span>}
                        />  
                    </div>
                </div>
            }
        </MainWrapper>
    )
}

const mapStateToProps = (state, ownProps) => {
    return {
        searchEmployeeData: state.admin_parkingAccess.searchEmployeeData,
        accessData: state.admin_parkingAccess.accessData,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _getSearchUser: (data) => dispatch(
            _getSearchUser(data)
        ),
        _save: (data) => dispatch(
            _save(data)
        ),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Form)

const MainWrapper = Styled.div`
    margin: 10rem 0;
    background-image: url(${Squares});
    background-position: right bottom;
    background-repeat: no-repeat;
    .SquareImg{
        position: absolute;
        z-index: -1;
    }
    .formWrapper{
        background: ${Colors.white};
        border-radius: 5px;
        border: 1px solid ${Colors.gainsboroSolid};
        padding: 4rem;
        .formHeader{
            h4{
                font-size: 26px;
                font-weight: 600;
            }
        }

        .formContent {
            label{
                font-weight: 600;
            }

            .asterisk{
                color: ${Colors.grenadier};
            }

            .no_required_data {
                margin-top:60px;
                height: 20px;
                letter-spacing: 0px;
                color: #464646;
                opacity: 1;
                text-align: center;
                font-weight: bold;
            }

        }

    }

    .submitBtn{
        .saveBtn {
            background: ${Colors.grenadier};
            color: ${Colors.white};
            height: 45px;
            padding: 0 30px;
            border-radius: 4px;
        }

        .cancelBtn {
            background: ${Colors.white};
            color: ${Colors.black};
            height: 45px;
            padding: 0 30px;
            border-radius: 4px;
            margin-right: 10px;
            border: 1px solid ${Colors.black};
        }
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
            margin-top: 50px;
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
            // z-index: 1;
        }
        
        &__content {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: #FFFFFF;
            padding: 46px;
            border-radius: 8px;
            width: 590px;
            height: 272px;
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
    }

    .alert {
        width: 100vw;
        height: 100vh;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        position: fixed;
        display: block;
        z-index: 1;
    }
    
    .alert__overlay {
        background: rgba(49,49,49,0.8);
        width: 100vw;
        height: 100vh;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        position: fixed;
    }
    
    .alert__content {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #22992E;
        border-radius: 8px;
        z-index: 2;
        width: 800px;
        height: 59px;
    }
    
    .a-alert-has-icon {
        color: #ffffff;
        background: #22992E;
        width: 800px;
        height: 59px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .a-alert-icon-wrapper {
        margin-right: 22px;
    }
    
    .a-alert-text-content {
        color: #ffffff;
        font-size: 16px;
    }
    
    .a-alert-wrapper {
        width: 800px!important;
        height: 59px;
        display: inline-block!important;
    }
    

`

