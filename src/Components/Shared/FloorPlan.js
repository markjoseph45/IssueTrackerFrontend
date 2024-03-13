import React from 'react'
import Styled from "styled-components";
import Colors from "./../../Utilities/Styles/Colors";



import Magnify from "./../../Utilities/Images/Homepage/search-fill.svg";
import Minus from "./../../Utilities/Images/Homepage/minus-fill.svg";
import Plus from "./../../Utilities/Images/Homepage/plus-fill.svg";

function FloorPlan({seatBookingData}) {
    const showZoom = () => {
        const magnify =  document.querySelector(".floor__zoom-icon-wrap--magnify")
        const minus =  document.querySelector(".floor__zoom-icon-wrap--minus")
        const plus =  document.querySelector(".floor__zoom-icon-wrap--plus")
        magnify.classList.toggle("activeBtn--magnify")
        minus.classList.toggle("activeBtn--minus")
        plus.classList.toggle("activeBtn--plus")
    }

    let zoomEvent = 100
    const zoomImg = (zoomType) => {
        const img = document.querySelector('.floor__img')

        if (zoomType === 'zoomOut' && zoomEvent > 100) {
            zoomEvent = (zoomEvent - 5)
            img.style.width = zoomEvent+'%'
            img.style.height = zoomEvent+'%'
            return zoomEvent
        } else if (zoomType === 'zoomIn') {
            zoomEvent = (zoomEvent + 5)
            img.style.width = zoomEvent+'%'
            img.style.height = zoomEvent+'%'
            return zoomEvent
        } else { return zoomEvent}
    }

  return (
    <MainWrapper>
        <div className='floorWrapper'>
            <div className='floor__zoom-container'>
                <div className='floor__zoom-wrapper'></div>
                <button className='floor__zoom-icon-wrap floor__zoom-icon-wrap--magnify'
                    onClick={showZoom}
                >
                    <img src={Magnify} alt=''/>
                </button>
                <button className='floor__zoom-icon-wrap floor__zoom-icon-wrap--minus'
                onClick={() => (zoomImg('zoomOut'))}
                >
                    <img src={Minus} alt=''/>
                </button>
                <button className='floor__zoom-icon-wrap floor__zoom-icon-wrap--plus'
                onClick={() => (zoomImg('zoomIn'))}
                >
                    <img src={Plus} alt=''/>
                </button>
            </div>
            <div className='floor__img-wrapper'>
                <img 
                
                src={require(`../../Utilities/Images/Floor Plan/${seatBookingData.reqSeatLocation}.jpg`)}
                alt="floor plan" 
                className='floor__img'/>
            </div>
        </div>
        <div className='floorName'>
            <p>{seatBookingData.reqSeatLocation}</p>
        </div>
    </MainWrapper>
  )
}

export default FloorPlan

const MainWrapper = Styled.div`
 
`