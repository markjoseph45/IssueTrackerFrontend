import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import Styled from "styled-components";
import Colors from "./../../../Utilities/Styles/Colors";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { searchEmployee } from '../../../Store/Actions/Admin/SeatBookingActions';


const ReserveTo = (props) => {

    const { editItem } = props;

    const [show, setShow] = useState(false);
    const [resData, setResData] = useState({
        type: 1,
        name: '',
        loginUser: 'Juan Dela Cruz',
        group: 'Assurance'
    })
    const [employees, setEmployees] = useState([])
    const [submitStatus, setSubmitStatus] = useState(false)
    const [dropdownStatus, setDropdownStatus] = useState(false)

    const hideModal = () => {
        setShow(false)
    }

    const focusHandler = () => {
        setDropdownStatus(true)
    }

    const blurHandler = () => {
        console.log('blur')
        setTimeout(() => {
            setDropdownStatus(false)
        }, 100);
    }

    const searchHandler = () => {
        props.searchEmployee({
            searchKey: resData.name
        })
        .then(res => {
            setEmployees(res.data)
        })
    }

    const clickHandlerOpt = (item) => {
        setResData({
            ...resData,
            name: item.title
        })
        setDropdownStatus(false)
    }

    const listHandler = () => {
        return employees.map((item, i) => (
            <span className="dropdown-item" key={i} onClick={() => clickHandlerOpt(item)}>{item.title}</span>
        ));
    }

    useEffect(() => {
        if(Object.keys(editItem).length){
            setShow(true)
        }
    }, [editItem])
    
    useEffect(() => {
        searchHandler()
    }, [])


    return (
        <MainWrapper className={`modal fade ${show ? 'show d-block' : ''}`} id="exampleModal">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-body p-4">
                        <div className='bodyWrapper'>

                            <h5 className='fw-bold mb-4'>Reserve to</h5>
                            
                            <div className='mb-3'>
                                <div className="form-check form-check-inline">
                                    <input className="form-check-input" type="radio" name='userType' id="employee" 
                                    value={1}
                                    selected={resData.type === 1}
                                    onChange={(e) => setResData({
                                        ...resData,
                                        type: e.target.value
                                    })} />
                                    <label className="form-check-label" htmlFor="employee">Employee</label>
                                </div>
                                <div className="form-check form-check-inline">
                                    <input className="form-check-input" type="radio" name='userType' id="visitor"
                                        value={2}
                                        selected={resData.type === 2}
                                        onChange={(e) => setResData({
                                            ...resData,
                                            type: e.target.value
                                        })} />
                                    <label className="form-check-label" htmlFor="visitor">Visitor</label>
                                </div>
                            </div>

                            <div className="mb-3 searchWrapper">
                                <label htmlFor="name" className="form-label">Employee name</label>
                                <div className="input-group">
                                    <span className="input-group-text">
                                        <FontAwesomeIcon icon="search" />
                                    </span>
                                    <input type="text" className="form-control" id="name" placeholder="Search employee name"
                                    autoComplete='off'
                                    onChange={(e) => setResData({
                                        ...resData,
                                        name: e.target.value
                                    })}
                                    value={resData.name}
                                    onFocus={focusHandler} 
                                    onBlur={blurHandler}
                                    onKeyUp={searchHandler} />
                                </div>
                                <div className="dropdown">
                                    <div className={`dropdown-menu ${(dropdownStatus) ? 'show' : null}`} aria-labelledby="dropdownMenuButton">
                                        {listHandler()}
                                    </div>
                                </div>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Admin in charge</label>
                                <input type="text" className="form-control" disabled
                                value={resData.loginUser} />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Group</label>
                                <input type="text" className="form-control" disabled
                                value={resData.group} />
                            </div>

                            <div className='btnWrapper mt-5'>
                                <button className='btn goBack' onClick={() => hideModal()}
                                    disabled={submitStatus}>
                                    Cancel
                                </button>
                                <button className='btn confirm'>
                                    Add
                                </button>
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
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        searchEmployee: (data) => dispatch(
            searchEmployee(data)
        ),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ReserveTo)


const MainWrapper = Styled.div`
    background-color: rgba(0, 0, 0, .5);
    padding: 20px;
    .bodyWrapper{
        label{
            font-weight: 600;
        }
        input[type="text"]{
            height: 43px;
            &:focus{
                box-shadow: none;
                outline: none;
                border-color: ${Colors.cottonSeed};
            }
        }
        .form-check-input:checked {
            background-color: ${Colors.grenadier};
            border-color: ${Colors.grenadier};
        }
        .dropdown-menu{
            width: 100%;
            max-height: 200px;
            overflow-y: auto;
            overflow-x: hidden;
            &:hover{
                cursor: pointer;
            }
        }
        .searchWrapper{
            .input-group{
                height: 43px;
                .input-group-text{
                    background: transparent;
                    border: 1px solid ${Colors.cottonSeed};
                }
            }
            .form-control{
                border: 1px solid ${Colors.cottonSeed};
                border-left: none !important;
                &:focus{
                    box-shadow: none;
                    outline: none;
                }
            }
        }
    }
    .btnWrapper{
        display: flex;
        justify-content: space-between;
        .goBack{
            width: 100px;
            border: 1px solid ${Colors.mediumGrey};
            border-radius: 4px;
        }
        .confirm{
            width: 110px;
            background: ${Colors.grenadier};
            border: 1px solid ${Colors.grenadier};
            border-radius: 4px;
            color: ${Colors.white};
        }
    }
`