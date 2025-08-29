import React from 'react'
import Styled from 'styled-components'

const MaintenancePage = () => {
  return (
    <MainWrapper>
      <div class="main">
        <div class="maintenance-wrapper">
            <div class="maintenance" id="maintenance">
                <div class="maintenance__logo">
                  <img class='maintenance__logo-img' alt="pwc logo" src={require('../../Utilities/Images/PwCLogo/logo4.png')} />
                </div>
                <div class="maintenance__img-wrap">
                  <img class="maintenance__img" alt="maintenance img" src={require('../../Utilities/Images/Maintenance/PwC_Repre_Illus_Iso_Education-Coding-Online-Education.png')} />
                </div>
                <div class="maintenance__title">
                    Reservation Management System is currently under maintenance.
                </div>
                <div class="maintenance__text">
                    We are working in progress to make this application available again soon. 
                    <br/>We apologize for the inconvenience and appreciate your patience.
                </div>
            </div>
        </div>
    </div>
    </MainWrapper>
  )
}

const MainWrapper = Styled.div`
  .main {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    margin: 0;
    padding: 100px;
  }
  
  .maintenance {
    /* width: 346px !important; */
    padding: unset !important;
  }
  
  .maintenance__logo {
    text-align: center;
  }
  
  .maintenance__logo-img {
      width: 161px;
      height: 122px;
  }

  .maintenance__img-wrap {
      text-align: center;
      margin-top: 100px;
  }
  
  .maintenance__img {
      width: 451px;
      height: 384px;
  }
  
  .maintenance__title {
      font-size: 40px;
      line-height: 56px;
      margin: 70px 0 36px 0;
      font-weight: 700;
      text-align: center;
  }
  @media only screen and (max-width: 1400px) {
      .maintenance__title {
          font-size: 32px;
          line-height: 42px;
          margin: 40px 0 24px 0;
      }
  }

  .maintenance__text {
      font-size: 32px;
      line-height: 43px;
      text-align: center;
  }
  @media only screen and (max-width: 1400px) {
      .maintenance__text {
          font-size: 24px;
          line-height: 32px;
      }
  }
`
export default MaintenancePage
