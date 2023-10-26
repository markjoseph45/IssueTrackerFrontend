import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import Styled from "styled-components";
import Colors from "./../../../Utilities/Styles/Colors";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import auth from "./../../../Utilities/Shared/Auth";
let emp = localStorage.getItem('emp');
let user = JSON.parse(localStorage.getItem('user'));

const ReserveTo = (props) => {

    // const { editItem, tempEmp } = props; // uncomment true
    const { editItem } = props;

    const [show, setShow] = useState(false);
    const [resData, setResData] = useState({})
    const [employees, setEmployees] = useState([])
    const [submitStatus, setSubmitStatus] = useState(false)
    const [dropdownStatus, setDropdownStatus] = useState(false)
    const [searchKey, setSearchKey] = useState('')

    const [tempEmp, setTempEmp] = useState(emp ? JSON.parse(emp) : []) // COMMENT TRUE
    
    
    const hideModal = () => {
        setShow(false)
        props.removeEditItem();
    }

    const focusHandler = () => {
        searchHandler()
        setDropdownStatus(true)
    }

    const blurHandler = () => {
        if (resData.EmpName) {
            setSearchKey(resData.EmpName)
        }
        setTimeout(() => {
            setDropdownStatus(false)
        }, 500);
    }

    const searchHandler = () => {
        let updatedList = [...tempEmp]
        updatedList = updatedList.filter(item => {
            return (item.EmployeeName).toLowerCase().indexOf((searchKey).toLowerCase()) !== -1;
        })
        setEmployees(updatedList)
    }


    const clickHandlerOpt = (item) => {
        setResData({
            ...resData,
            'Employee Code' : item['Employee Code'],
            EmpName: item.EmployeeName,
            ReqGUID: item.GUID,
            reqEmail: item.Email,
            vcGroupDesc: item.vcGroupDesc
        })
        setSearchKey(item.EmployeeName)
    }

    const listHandler = () => {
        if(employees.length){
            return employees.map((item, i) => (
                <span key={i} onClick={() => clickHandlerOpt(item)}
                    className={`dropdown-item ${(resData['Employee Code'] === item['Employee Code']) ? 'active' : ''}`}>
                    {item.EmployeeName}
                </span>
            ));
        }
    }

    const submitReadyHandler = () => {
        return (resData['Employee Code'] && resData.EmpType) ?  true : false;
    }

    const addHandler = () => {
        props.addEmployee(resData)
        hideModal()
    }

    const radioHandler = (e) => {
        setResData({
            ...resData,
            EmpType: e.target.value
        })
    }

    useEffect(() => {
        if(Object.keys(editItem).length){
            setShow(true)
            setResData({
                ...editItem,
                'Employee Code': '',
                EmpType: '',
                vcGroupDesc: ''
            })
            setSearchKey('');
        }
    }, [editItem])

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
                                    value={'1'}
                                    checked={resData.EmpType === '1'}
                                    onChange={radioHandler}/>
                                    <label className="form-check-label" htmlFor="employee">Employee</label>
                                </div>
                                <div className="form-check form-check-inline">
                                    <input className="form-check-input" type="radio" name='userType' id="visitor"
                                        value={'2'}
                                        checked={resData.EmpType === '2'}
                                        onChange={radioHandler} />
                                    <label className="form-check-label" htmlFor="visitor">Visitor</label>
                                </div>
                            </div>

                            <div className="mb-3 searchWrapper">
                                <label htmlFor="name" className="form-label">Employee name</label>
                                <div className="input-group">
                                    <span className="input-group-text" >
                                        <FontAwesomeIcon icon="search" />
                                    </span>
                                    <input type="text" className="form-control" id="name" 
                                    placeholder={`${(tempEmp.length) ? 'Search employee name' : 'Please wait...'}`}
                                    disabled={!tempEmp.length}
                                    autoComplete='off'
                                    onChange={(e) => setSearchKey(e.target.value)}
                                    value={searchKey}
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
                                    value={`${user.first_name} ${user.family_name}`} />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Group</label>
                                <input type="text" className="form-control" disabled
                                value={user.vcGroupDesc} />
                            </div>

                            <div className='btnWrapper mt-5'>
                                <button className='btn goBack' onClick={() => hideModal()}
                                    disabled={submitStatus}>
                                    Cancel
                                </button>
                                <button className='btn confirm'
                                onClick={addHandler}
                                disabled={!submitReadyHandler()}>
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
        // tempEmp: state.admin_seats.tempEmp, // uncomment true
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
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
            .dropdown-item{
                &.active{
                    background: ${Colors.grenadier};
                }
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