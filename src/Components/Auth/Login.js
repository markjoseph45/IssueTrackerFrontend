import React, { useState, useEffect } from 'react';
import Styled from "styled-components";
import Colors from "./../../Utilities/Styles/Colors";
import { _login } from '../../Store/Actions/User/SeatActions';
import { connect } from 'react-redux';
import { useNavigate } from "react-router-dom";

const Login = (props) => {

  const navigate = useNavigate();

  const [guid, setguid] = useState('');

  const submitHandler = () => {
    props._login({ guid })
    .then( res => {
      if(res.data.passed){
        localStorage.setItem('user', JSON.stringify(res.data.result.user));
        localStorage.setItem('token', JSON.stringify(res.data.result.token));
        // 

        // console.log(res.data)
        // console.log(res.data.result)
        if(res.data.result.user.role_id !== '2') {
          // window.location.href = '/user/seat_booking';
          return navigate(`/admin/seat_booking`)
        } else {
          return navigate(`/user/seat_booking`)
        }
        

      }else{
        alert('Credentials not found')
      }
    })
  }


  return (
    <MainWrapper className='container'>
      <div className='row justify-content-md-center'>
        <div className='col-4 mt-4'>
            <h3 className='mb-4'>Login</h3>
            <div className="form-group mb-3">
              <input type="text" className="form-control" placeholder="Enter email"
              value={guid}
              onChange={(e) => setguid(e.target.value)} />
            </div>
            <button type="submit" className="btn" onClick={submitHandler}
            disabled={!guid.length}>Submit</button>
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
    _login: (data) => dispatch(
      _login(data)
    ),
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(Login)


const MainWrapper = Styled.div`
  button{
    background: ${Colors.grenadier};
    border-color: ${Colors.grenadier};
    color: ${Colors.white};
    &:hover{
      background: ${Colors.grenadier};
    }
  }
`