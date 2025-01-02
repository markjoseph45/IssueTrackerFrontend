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
        let result = res.data.result;

        let user = result.user;
        if (user.Group === 'CON') {
          window.location.href = '/unathorized';
        }else{
          localStorage.setItem('user', JSON.stringify(result.user));
          localStorage.setItem('token', result.token);
          window.location.href = '/user/warning_banner'
        }

        // let access = result.user.roles.find(obj => obj.id === 1);
        // if (access) {
        //     // window.location.href = '/admin/seat_booking';
        //     // return navigate(`/admin/seat_booking`)
        //     window.location.href = '/user/warning_banner'
        //   } else {
        //     window.location.href = '/user/seat_booking';
        //     // return navigate(`/user/seat_booking`)
        //   }

      }else{
        // alert('Credentials not found')
        window.location.href = '/unathorized';
      }
    })
  }


  return (
    <MainWrapper className='container'>
      <div className='row justify-content-md-center'>
        <div className='col-4 mt-4'>
            <h3 className='mb-4'>Login</h3>
            <div className="form-group mb-3">
              <input type="text" className="form-control" placeholder="Enter pwc email"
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