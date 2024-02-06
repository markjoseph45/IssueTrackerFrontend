import React from 'react'
import Styled from 'styled-components';
import Bldg from "./../../Utilities/Images/Homepage/Bldg1.png";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Colors from "./../../Utilities/Styles/Colors";

const OfficeLayout = () => {
    return (
        <ContainerFluid className='container-fluid bg-white'>
            <div className='container'>
                <div className='row' style={RowWrapper}>
                    <div className='col-sm-12 col-md-6 col-lg-6 text-start'>
                        <ImageWrapper className='imageWrapper'>
                            <ImageDiv>
                            </ImageDiv>
                        </ImageWrapper>
                    </div>
                    <div className='col-sm-12 col-md-6 col-lg-6'>
                        <div className='text-start'>
                            <h3 style={MidBannerLabel}>PwC authorized staff only</h3>
                            <p>
                                Information stored or processed in this system is the property of Isla Lipana & Co./PricewaterhouseCoopers. <br/>
                                By accessing and using this system, you are consenting to system monitoring for law enforcement and other purposes<br/>
                                Unauthorized use of this application may subject you to criminal prosecution and penalties.
                            </p>
                        </div>
                        <div className='mt-5'>
                            <button className='btn btnOfficeLayout'>
                                View office layout
                                <FontAwesomeIcon icon='arrow-right' className='ms-3' />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </ContainerFluid>
    )
}


const ImageWrapper = Styled.div`
    height: 400px;
    borderRadius: 5px;
    background:
    linear-gradient(to right, #ffb803 8px, transparent 8px) 0 0,
    linear-gradient(to bottom, #ffb803 8px, transparent 8px) 0 0,
    linear-gradient(to left, #333 8px, transparent 8px) 100% 100%,
    linear-gradient(to top, #333 8px, transparent 8px) 100% 100%;
    background-repeat: no-repeat;
    background-size: 50% 50%;
    padding: 8px;
`

const ImageDiv = Styled.div`
    height: 100%;
    width: 100%;
    border: 1px solid rgb(204 204 204);
    border-top-right-radius: 5px;
    border-bottom-left-radius: 5px;
    background-image: url(${Bldg});
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
`

const MidBannerLabel = {
    fontSize: '1.80rem',
    fontWeight: '700'
}

const RowWrapper = {
    marginTop: '5rem',
    paddingTop: '7rem',
    paddingBottom: '7rem'
}

const ContainerFluid = Styled.div`
    .btnOfficeLayout{
        background: ${Colors.grenadier};
        color: ${Colors.white};
        padding: 0 20px;
        height: 45px;
    }
`

export default OfficeLayout