import React from 'react'
import Styled from 'styled-components';
import Colors from "./../../Utilities/Styles/Colors";

const Footer = () => {
  return (
    <FooterWrapper className='container-fluid'>
        <div className='container'>
            <p>
                2023 PwC All rights reserved. PwC refers to the network and/or more of its member firms, each of which is sepearate legal entity.
            </p>
            <p>
                Please see <a href='text.html'>pwc.com/structure</a> for further details.
            </p>
        </div>
    </FooterWrapper>
  )
}

const FooterWrapper = Styled.div`
    padding: 50px;
    background: ${Colors.dune};
    color: ${Colors.white};
    p{
        font-size: 13px;
        margin: 0;
        a{
            color: ${Colors.white};
        }
    }
`

export default Footer