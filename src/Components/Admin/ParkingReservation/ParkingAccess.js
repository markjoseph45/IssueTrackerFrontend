import React, {useState, useEffect} from 'react';
import Styled from "styled-components";
import Colors from "../../../Utilities/Styles/Colors";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Switch } from 'appkit-react';
import { _getSearchUser, _save } from "./../../../Store/Actions/Admin/ParkingReservationAction";
import { connect } from 'react-redux';
import Pagination from "./../../Shared/Pagination";

const ParkingAccess = (props) => {

    const {searchEmployeeData, toAccess, activeOffice} = props

    const [searchUser, setSearchUser] = useState(null)
    const [submitStatus, setSubmitStatus] = useState(false)
    const [data, setData] = useState(searchEmployeeData.data)
    const [selectedUser, setSelectedUser] = useState([])


        // only for checkinf of data
    useEffect(() => {
        return console.log("selectedUser:", selectedUser)
    }, [selectedUser])

    useEffect(() => {
        setData(searchEmployeeData.data)
    }, [searchEmployeeData])

    const handleSearch = (e) => {
        const value = e.target.value
        setSearchUser(value)
    }

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            
            if(searchUser === "") {
                props.SEARCH_DATA({})
            } else if(searchUser !== null) {
                setSubmitStatus(true);
                props._getSearchUser({searchKey : searchUser})
                .then(res => {
                    setSubmitStatus(false);
                })
            }
           
        }, 2000)
        return () => clearTimeout(delayDebounceFn)
    }, [searchUser])

    useEffect(() => {
        props.ACCESS_DATA(selectedUser)  
    }, [selectedUser])


    const handleSwitchChange = (index, EmployeeCode,  switchType) => (checked ) => {
         /* deep copy the data*/
        const newData = JSON.parse(JSON.stringify(data))
        newData[index][switchType] = checked ? '1' : '0';

         /* get the userdata of the click switch */
        const userData = {
            'EmployeeCode': newData[index]['EmployeeCode'],
            'Transponder': newData[index]['Transponder'],
            'ParkingAccess': newData[index]['ParkingAccess'],
        }

        /* check if the item click is in the selecterUser array then return index and, return -1 if not */
        const checkEmployeeCode = selectedUser.findIndex(item => item.EmployeeCode === EmployeeCode)

        /* check if not in selecterUser array */
        if (checkEmployeeCode === -1) {
            setSelectedUser(prevSelected => [
                ...prevSelected, 
                userData
            ])
        } else { 
             /*checking if in origin data, getting the data from the original userdata */
            const originalData = searchEmployeeData.data[searchEmployeeData.data.findIndex(item => item.EmployeeCode === userData.EmployeeCode)]
            
            if (originalData) {
                const matches = Object.keys(userData).every(key => userData[key] === originalData[key])

                if (matches) {
                /* Remove matched userData from selectedUser array */
                    setSelectedUser(prevSelected => prevSelected.filter(item => item.EmployeeCode !== userData.EmployeeCode));
                } else {
                    /* Update the specific  selectedUser array */
                    setSelectedUser(prevSelected => prevSelected.map(item => {
                        if (item.EmployeeCode === userData.EmployeeCode) {
                            return userData
                        } 
                        return item
                    }))
                }
            }
        }
        return setData(newData)
    }

    const pageHandler = (page) => {
        let activationData = {
            searchKey: searchUser,
            page: page
        }
        props._getSearchUser(activationData)
    }

    const trHandler = () => {
        return (
            Array.isArray(data) ? (
                data.map((item, index) => (
                    <tr key={index}>
                        <td>{item.Name}</td>
                        <td>{item.GUID}</td>
                        <td>{item.Email}</td>
                        <td className='switch'>
                            <Switch
                                checked={item.Transponder === '1'}
                                onChange={handleSwitchChange(index,item.EmployeeCode, 'Transponder')}
                                onText="Yes  "
                                offText="No"
                                value={item.EmployeeCode}
                                
                            />
                        </td>
                        <td className='switch'>
                            <Switch
                                checked={item.ParkingAccess === '1'}
                                onChange={handleSwitchChange(index, item.EmployeeCode , 'ParkingAccess')}
                                onText="Allowed  "
                                offText="Denied"
                                value={item.EmployeeCode}
                                
                            />
                        </td>
                    </tr>
                    )) 
            ) : (null)

            
        )
        

    }


    return (
        <MainWrapper className='row mt-4'>
            <div className='col-12 mb-3'>
                <div className='row'>
                    <div className='col-sm-12 col-md-7'>
                        <div className='row'>
                            <div className='col-sm-12 col-md-8 searchWrapper' >
                                <div className="input-group"  >
                                    <span className={`input-group-text ${(!Object.keys(activeOffice).length) ? 'disabled' : ''}` }>
                                        {/* <FontAwesomeIcon icon='search' /> */}

                                        {
                                            (submitStatus) ?
                                                <FontAwesomeIcon icon='spinner' className='spinner' />
                                            :
                                                <FontAwesomeIcon icon='search' />
                                        }
                                    </span>
                                    <input 
                                    disabled={!Object.keys(activeOffice).length}
                                        type="text" 
                                        className="form-control" 
                                        placeholder="Search for employee name or GUID" 
                                        onChange={handleSearch}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>  
            { (!Object.keys(searchEmployeeData).length || !searchUser) ?
            (<div className='row mt-5 mb-5 text-center noSeatsWrapper'>
                <div className='col'>
                    <p>To view the employee parking access status, kindly input the employee or GUID on the search bar.</p>
                </div>
            </div>) 
            : (<>                      
            <div className='col-12 hrWrapper'>
                            <hr />
                        </div>          
            <div className='col-12 tableTitle'>
                <h3>Select employee you want to provide access to parking reservation</h3>
            </div>
            <div className='col tableWrapper'>
                <div className='table-responsive'>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>GUID</th>
                                <th>Email</th>
                                <th className='txt-center'>Shared Transponder</th>
                                <th className='txt-center'>Parking Access</th>
                            </tr>
                        </thead>
                        <tbody>
                            {trHandler()}
                        </tbody>
                    </table>
                </div>
                {/* <div className='row'>
                    <div className='col showingPageDisplay'>
                        <p>Showing 1 to 10</p>
                    </div>
                    <div className='col paginationWrapper'>
                        <nav aria-label="Page navigation example">
                            <ul className="pagination justify-content-end">
                                <li className="page-item me-3">
                                    <a className="page-link disabled arrowsLink" href="test.html" aria-label="Previous">
                                        <FontAwesomeIcon icon="chevron-left" />
                                    </a>
                                </li>
                                <li className="page-item active"><a className="page-link" href="test.html">1</a></li>
                                <li className="page-item"><a className="page-link" href="test.html">2</a></li>
                                <li className="page-item"><a className="page-link" href="test.html">3</a></li>
                                <li className="page-item ms-3">
                                    <a className="page-link arrowsLink" href="test.html" aria-label="Next">
                                        <FontAwesomeIcon icon="chevron-right" />
                                    </a>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div> */}
                <Pagination paginationData={searchEmployeeData} changePage={(page) => pageHandler(page)} />
            </div>
            </>)
            }
        </MainWrapper>        
        )

}

const mapStateToProps = (state, ownProps) => {
    return {
        searchEmployeeData: state.admin_parkingAccess.searchEmployeeData,
        toAccess: state.admin_parkingAccess.accessData,
        activeOffice: state.shared.activeOffice,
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
        ACCESS_DATA: (data) => dispatch({
            type: "ACCESS_DATA",
            payload: data
        }),
        SEARCH_DATA: (data) => dispatch({
            type: "SEARCH_DATA",
            payload: data
        }),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ParkingAccess)

const MainWrapper = Styled.div`

    .spinner {
        animation: spin infinite 5s linear;
    }
        @keyframes spin {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }
    .tableTitle{
        h3{
            font-size: 26px;
            font-weight: 600;
        }
    }

    .searchWrapper{
        .input-group{
            height: 45px;
            .input-group-text{
                background: transparent;
                border: 1px solid ${Colors.cottonSeed};
            }

            .disabled {
                background-color: #e9ecef;
                opacity: 1;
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

    .activateSeatWrapper{
        button{
            height: 45px;
            background: ${Colors.grenadier};
            color: ${Colors.white};
            border-radius: 4px;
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

    .tableWrapper{
        table{
            
            thead{
                th{
                    background: ${Colors.porcelain};
                    font-weight: 600;
                    vertical-align: middle;
                }
            }
            tbody{
                tr{
                    td{
                        vertical-align: middle;
                    }
                }
            }

            .checkboxIcon{
                margin: 10px 0 0 15px;

                input{
                    border-color: ${Colors.mediumGrey};
                    &:checked{
                        background-color: ${Colors.grenadier};
                        border-color: ${Colors.grenadier};
                    }
                }
            }
            .statusWrapper{
                display: flex;
                align-items: center;
                .dotStatus {
                    height: 12px;
                    width: 12px;
                    border-radius: 50%;
                    display: inline-block;
                    &.blocked{
                        background-color: ${Colors.darkPastelRed};
                    }
                    &.reserved{
                        background-color: ${Colors.goldDrop};
                    }
                    &.available{
                        background-color: ${Colors.irishGreen};
                    }
                }
            }
        }
    }

    .a-toggle {
        .a-toggle-mark {

            .on{
                background-color: #22992E;
            }     
            
            .off {
                background-color: #C52A1A;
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
                background-color: ${Colors.grenadier};
                color: ${Colors.white};
            }
            .page-link{
                border: none;
                border-radius: 50%;
                color: ${Colors.mediumGrey};
                font-size: 13px;
                &.disabled{
                    background: ${Colors.gainsboroSolid} !important;
                }
            }
            .arrowsLink{
                background: ${Colors.charlestonGreen};
                color: ${Colors.white};
            }
        }
    }

    .txt-center, .switch {
        text-align: center;
    }

`

