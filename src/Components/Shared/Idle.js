import React from 'react'
import IdleChecker from "react-idle";
import { connect } from 'react-redux';
import { logOut } from '../../Store/Actions/Auth/PwCIdentityActions';



const Idle = (props) => {

    const LogoutHandler = () => {

        props.logOut()
        .then(res => {
            console.log(res)
            console.log("You are idle.")
            window.localStorage.clear()
            window.location.replace("https://login.pwc.com/openam/UI/Logout");
            alert('Youve been idle for a while, logging you out!');
        })
        
    }

    return (
        <IdleChecker
            timeout={1800000}
            render={({ idle }) =>
                (idle)
                    ? LogoutHandler()
                    : console.log("Active")
            }
        />
    )
}


// const mapStateToProps = (state, ownProps) => {
//     return {
//         timeDetails: state.seats.timeDetails,
//     }
// }

const mapDispatchToProps = (dispatch) => {
    return {
        logOut: () => dispatch(
            logOut()
        ),
    }
}

export default connect(null, mapDispatchToProps)(Idle)
