import React from 'react';
import Styled from "styled-components";
import Colors from "./../../Utilities/Styles/Colors";
import { Link } from "react-router-dom";
import { checkUser } from "./../Security/AuthUser";

const BreadcrumbLinks = () => {

    const homeLinkHandler = () => {
        if (checkUser().Group === 'BWN') {
            return '/user/meeting_room';
        } else {
            return '/user/seat_booking';
        }
    }

  return (
    <MainWrapper className='container-fluid'>
        <div className='container containerBreadcrumb'>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                        <Link to={homeLinkHandler()}>Home</Link>
                    </li>
                    <li className="breadcrumb-item">
                        <Link to="" className='active'>Booking Overview</Link>
                    </li>
                </ol>
            </nav>
        </div>
    </MainWrapper>
  )
}

const MainWrapper = Styled.div`
    border-top: 1px solid ${Colors.gray};
    --bs-breadcrumb-divider: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxwYXRoIGQ9Ik0yLjUgMEwxIDEuNSAzLjUgNCAxIDYuNSAyLjUgOGw0LTQtNC00eiIgZmlsbD0iY3VycmVudENvbG9yIi8+PC9zdmc+);

    margin-top: 72px;
    
    nav{
        margin-top: 15px;
    }
    a{
        color: ${Colors.black};
        text-decoration: none;
        &.active{
            color: ${Colors.grenadier};
        }
    }
    .containerBreadcrumb {
        max-width: 95%;
        padding-left: 0;
    }
`

export default BreadcrumbLinks