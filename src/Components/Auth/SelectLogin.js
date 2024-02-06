import React from 'react'
import { Link } from "react-router-dom";

const SelectLogin = () => {
  return (
    <div className='container pt-5'>
        <h2 className='text-center'>Hoteling Login</h2>
        <div className='row justify-content-md-center pt-5'>
            <div className='col-md-4 text-center'>
                <button className='btn btn-dark'>
                    PwC Identity Login
                </button>
            </div>
            <div className='col-md-4 text-center'>
                <Link to={'/manual_login'} className='btn btn-danger'>
                    Manual Login
                </Link>
            </div>
        </div>
    </div>
  )
}

export default SelectLogin