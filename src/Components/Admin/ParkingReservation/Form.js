import React, { useState} from 'react'
import Styled from 'styled-components'
import Colors from "./../../../Utilities/Styles/Colors";
import Squares from "./../../../Utilities/Images/Homepage/Squares.svg";
import ParkingAccess from "./ParkingAccess";


const Form = () => {

   

    const handleSave = (e) => {
        e.preventDefault();
        return console.log('Save')
        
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
                            <button type='button' className='btn btn-inline cancelBtn'>
                                Cancel
                            </button>
                            <button type='button' className='btn btn-inline saveBtn' onClick={(e) => handleSave(e)}>
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </MainWrapper>
    )
}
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
        border-radius: 24px;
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

`

export default Form