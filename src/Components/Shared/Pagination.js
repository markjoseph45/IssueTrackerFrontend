import React, { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Styled from 'styled-components';
import Colors from "./../../Utilities/Styles/Colors";

const Pagination = (props) => {

    const { paginationData } = props;
    
    const [pagination, setPagination] = useState({
        lastPage: '',
        activePage: '',
        startPage: 0,
        endPage: 0
    });

    const getLinks = () => {
        if (Object.keys(paginationData).length) {
            let links = paginationData.links;
            let lastPage = paginationData.last_page;
            let activeLink = links.find(Obj => Obj.active === true);
            let activePage = activeLink.label;
            let startPage, endPage;

            if (lastPage <= 7) { // less or eqaul to 7 pages
                startPage = 1;
                endPage = lastPage
            } else if ((Number(activePage) + 3) > lastPage) { // if activepage is near the last page
                startPage = Number(lastPage) - 6
                endPage = lastPage;
            }
            else { // get the active link in between
                startPage = Number(activePage) - 3;
                endPage = Number(activePage) + 3;
                if (startPage < 1) {
                    startPage = 1;
                    endPage = 7
                }
            }

            setPagination({
                lastPage: lastPage,
                activePage: activePage,
                startPage: startPage,
                endPage: endPage
            })
        }
    }

    const pageLinks = () => {
        let end = pagination.endPage;
        let start = pagination.startPage;
        let active = pagination.activePage;
        return (
            Array.from({ length: ((end + 1) - start) }, (_, i) => (
                (
                    <li className={`page-item ${((start + i) == active) ? 'active' : ''}`} key={i}>
                        <button className="page-link" onClick={() => pageHandler((start + i))}>
                            {start + i}
                        </button>
                    </li>
                )
            ))
        )
    }

    const pageHandler = (page) => {
        props.changePage(page)
    }

    useEffect(() => {
      getLinks();
    }, [paginationData])
    

  return (
        <MainWrapper className='row'>
          { 
            (Object.keys(paginationData).length && paginationData.data.length) ?
                <React.Fragment>
                    <div className='col-4 d-none d-sm-block showingPageDisplay'>
                        <p>Showing {paginationData.from} to {paginationData.to} of {paginationData.total}</p>
                    </div>
                    <div className='col paginationWrapper'>
                        <div className="row pagination-wrapper">
                            <nav className="">
                                <ul className="pagination justify-content-end">
                                    <li className="page-item me-3">
                                        <button className={`page-link arrowsLink ${(pagination.activePage == 1) ? 'disabled' : ''}`}
                                            onClick={() => pageHandler(Number(pagination.activePage) - 1)}>
                                            <FontAwesomeIcon icon="chevron-left" />
                                        </button>
                                    </li>
                                    {pageLinks()}
                                    <li className="page-item ms-3">
                                        <button className={`page-link arrowsLink ${(pagination.activePage == pagination.lastPage) ? 'disabled' : ''}`}
                                            onClick={() => pageHandler(Number(pagination.activePage) + 1)}>
                                            <FontAwesomeIcon icon="chevron-right" />
                                        </button>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                    </div>
                </React.Fragment>
            : null
          }
        </MainWrapper>
  )
}


export default Pagination


const MainWrapper = Styled.div`
    .showingPageDisplay{
        p{
            color: ${Colors.mediumGrey};
            text-wrap: nowrap;
        }
    }
    .paginationWrapper{
        .page-item{
            outline: none;

            &.active>.page-link{
                background-color: ${Colors.grenadier};;
                color: ${Colors.white};
                z-index: 0;
            }
            .page-link{
                border: none;
                border-radius: 50%;
                color: ${Colors.mediumGrey};
                font-size: 13px;
                outline: none;
                background: none;
                // z-index: ;
                &.disabled{
                    background: ${Colors.gainsboroSolid}; !important;
                }

                &:focus {
                    box-shadow: none;
                }
            }



            .arrowsLink{
                background: ${Colors.blackCow};
                color: ${Colors.white};
            }
        }

    }

    @media only screen and (max-width: 600px) {
    }
`