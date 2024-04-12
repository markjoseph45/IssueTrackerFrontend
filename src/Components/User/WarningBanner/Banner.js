import React from 'react'
import Styled from "styled-components";
import Colors from "./../../../Utilities/Styles/Colors";
import WarningBg from "../../../Utilities/Images/Homepage/warning-bg.png"

function Banner() {
    const handleProceed = () => {
        const storedData = localStorage.getItem('user')
        
        const parsedData = JSON.parse(storedData)
        let access = parsedData.roles.find(obj => obj.id === 1 || obj.id === 3)
        // console.log(parsedData)
        if (access) {
            window.location.href = '/admin/seat_booking';
            // return navigate(`/admin/seat_booking`)
        } else {
            window.location.href = '/user/seat_booking';
        // return navigate(`/user/seat_booking`)
        }
    }

    
  return (
    <MainWrapper>
      <div className='banner'>
        <div className='banner__container'>
            <div className='banner__header'>
                <h4>Warning</h4>
                <h4>[DC02]</h4>
            </div>
            <div className='banner__content'>
                <div className='banner__content-header'>
                Access to PricewaterhouseCoopers authorized staff only
                </div>
                <div className='banner__content-text'>
                Information stored or processed in this system is the property of Isla Lipana & Co./PricewaterhouseCoopers. <br/>By accessing and using this system, you are consenting to system monitoring for law enforcement and other purposes.<br/> Unauthorized use of this application may subject you to criminal prosecution and penalties.
                </div>
                <div className='banner__content-header'>
                Privacy Notice
                </div>
                <div className='banner__content-text'>
                If you are to proceed with the usage of the hoteling application, please be informed that the system will collect and use information regarding your current location. This will help our administrators keep track of the real time utilization of the available office amenities such as seats, meeting rooms and parking slots. Do you agree to proceed in using this application?
                </div>                
                <div className='banner__btn-wrap'>
                    <button className='banner__btn-cancel' href="">Cancel</button>
                    <button className='banner__btn-proceed'
                    onClick={handleProceed}>Proceed</button>
                </div>
            </div>
        </div>
      </div>
    </MainWrapper>
  )
}

export default Banner

const MainWrapper = Styled.div`
.banner {
    
    min-height: 100vh;
    width: 100%;
    position: relative;
    background-image: url(${WarningBg});
    background-size: cover;
    background-repeat: no-repeat; 

    // background-position: 100% 100%;


    &__container {
        width: 100%;
        padding: 132px 0 62px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
    }

    &__header {
        width: 1746px;
        height: 101px;
        background: #2D2D2D;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 50px;

        @media screen and (max-width: 1746px) {
            width: 94%;
            height: 80px;
            padding: 0 36px;
          }
        
        h4 {
            color: #fff;
            font-size: 35px;
            margin: 0;

            @media screen and (max-width: 1600px) {
                font-size: 24px;
              }
        }
    }

    &__content {
        width: 1746px;
        // height:698px;
        padding: 56px 74px 42px 74px;
        box-shadow: 0px 3px 6px #00000029;
        background: #fff;

        @media screen and (max-width: 1746px) {
            width: 94%;
            padding: 36px 60px 36px 60px;
          }
    }

    &__content-header {
        font-size: 35px;
        color: #464646;
        letter-spacing: -0.88px;
        text-align: left;
        line-height: 2.4;
        @media screen and (max-width: 1600px) {
            font-size: 24px;
            letter-spacing: -0.50px;
            line-height: 2;
          }
    }

    &__content-text {
        font-size: 24px;
        color: #464646;
        letter-spacing: -0.6px;
        text-align: left;
        line-height: 2.4;
        @media screen and (max-width: 1600px) {
            font-size: 18px;
            letter-spacing: -0.40px;
            line-height: 2;
          }
    }

    &__btn-cancel {
        width: 118px;
        height: 45px;
        background: #DEDEDE;
        border-radius: 3px;
        font-size: 16px;
        color: #464646;
        margin-right: 34px;
    }

    &__btn-proceed {
        width: 120px;
        height: 45px;
        background: #D04A02;
        border-radius: 3px;
        font-size: 16px;
        
        color: #FFFFFF;
    }

    &__btn-wrap {
        margin-top: 42px;
        display: flex;
        justify-content: center;
    }
}

.background-img {
    position: absolute;
    width: 100%;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;

    img {
        width: 100%;
        object-fit: cover;
    }
}

`
