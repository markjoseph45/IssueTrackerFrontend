import React from 'react'
import Styled from 'styled-components'
import { connect } from 'react-redux';


const Loader = (props) => {

    const { officeList, loader } = props;

    const loaderStatus = () => {
        if (officeList.length){
            return false;
        }
        if (loader === false){
            return false;
        }
        return true;
    }

    return (
        <MainWrapper className="overlay-loader" style={{ display: (loaderStatus()) ? 'block' : 'none'}}>
            <div id="text" className="text-center d-flex align-items-center">
                <div className="spinner-border me-2 text-yellow" role="status">
                </div>
                Please wait...
            </div>
        </MainWrapper>
    )
}

const mapStateToProps = (state, ownProps) => {
    return {
        officeList: state.shared.officeList,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Loader)


const MainWrapper = Styled.div`
    position: fixed;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.95);
    z-index: 99999;
    cursor: pointer;
    #text {
        position: absolute;
        top: 50%;
        left: 50%;
        font-size: 1.5rem;
        color: white;
        transform: translate(-50%, -50%);
        -ms-transform: translate(-50%, -50%);
    }
`