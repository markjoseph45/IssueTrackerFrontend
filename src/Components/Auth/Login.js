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
      if(res.data.length){
        localStorage.setItem('user', JSON.stringify(res.data[0]));
        // return navigate(`/user/seat_booking`)
        window.location.href = '/user/seat_booking';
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
              <input type="email" className="form-control" placeholder="Enter guid"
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