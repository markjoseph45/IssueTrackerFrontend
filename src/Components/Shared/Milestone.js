import React, { useState } from 'react';
import Styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Colors from "./../../Utilities/Styles/Colors";
import { connect } from 'react-redux';


const Milestone = (props) => {

    const { milestone_list } = props;

    console.log({ milestone_list })

    const DotHandler = () => {
        return (
            <DotWrapper>
                <span className='dot'></span>
                {
                    Array.from(Array(5), (e, i) => {
                        return <span className='dot d-none d-sm-none d-md-inline d-lg-inline' key={i}></span>
                    })
                }
            </DotWrapper>
        )
    }

    const MileStoneHandler = () => {
        return (
            milestone_list.map((item, index) => {
                return (
                    <React.Fragment key={index}>
                        <button type="button" className={`btn ${item.status}`}>
                            <span className="badge">
                                {
                                    (isNaN(item.circle_display)) ? <FontAwesomeIcon icon={item.circle_display} className='BadgeIcon' /> : item.circle_display
                                }
                            </span>
                            <span className='ms-2 d-none d-sm-none d-md-inline d-lg-inline'>
                                {item.text}
                            </span>
                        </button>
                        {(index !== 2) ? DotHandler() : null}
                    </React.Fragment>
                )
            })
        )
    }

    return (
        <MainWrapper className='row'>
            <div className='col-12'>
                <div className='milestoneWrapper'>

                    {
                        MileStoneHandler()
                    }

                </div>
            </div>
        </MainWrapper>
    )
}


const mapStateToProps = (state, ownProps) => {
    return {
        milestone_list: state.milestone.milestone_list,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Milestone)

const MainWrapper = Styled.div`
    .milestoneWrapper{
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 1rem;
        button{
            background: transparent;
            border: none;
            color: ${Colors.charlestonGreen};
            font-weight: 700;
            display: flex;
            align-items: center;
            &:hover{
                cursor: default;
            }
            &:focus{
                background: ${Colors.white};
                color: ${Colors.charlestonGreen};
            }
            .badge{
                background: ${Colors.charlestonGreen};
                border-radius: 50%;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                .BadgeIcon{
                    vertical-align: middle;
                }
            }
            &.inactive{
                color: ${Colors.gray};
                .badge{
                    background: ${Colors.gainsboroSolid};
                    color: ${Colors.muted};
                }
            }
            &.cancelled{
                color: ${Colors.redSolid};;
                .badge{
                    background: ${Colors.redSolid};
                    color: ${Colors.white};
                }
            }   
        }
    }
`

const DotWrapper = Styled.div`
    display: flex;
    gap: .5rem;
    .dot{
        height: 5px;
        width: 5px;
        background-color: ${Colors.muted};
        border-radius: 50%;
        display: inline-block;
    }
`