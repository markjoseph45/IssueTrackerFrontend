import React, { useState, useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Table from 'react-bootstrap/Table';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import { Link, useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { _getIssues, _getCategory, _escalate } from '../../Store/Actions/Issues/IssuesActions';

export const PRIORITY_HOURS = {
  Critical: 4,
  High: 24,
  Medium: 72,
  Low: 168,
};

const ListIssues = (props) => {

    const navigate = useNavigate();

    const { issuesList, categories } = props;
    const [filterBy, setFilterBy] = useState('');
    const [filterValue, setFilterValue] = useState('');

    useEffect(() => {
        props._getIssues({
            filterBy,
            filterValue
        })
    }, [filterBy, filterValue]);


    useEffect(() => {
        props._getCategory()
    }, []);


    const getEscalationTime = (createdAt, priority) => {
        const slaHours = PRIORITY_HOURS[priority] ?? 72;
        const createdTime = new Date(createdAt).getTime();
        const dueTime = createdTime + slaHours * 60 * 60 * 1000;
        const now = Date.now();
        const remainingMs = dueTime - now;

        const isOverdue = remainingMs <= 0;
        const absMs = Math.abs(remainingMs);

        const totalSeconds = Math.floor(absMs / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        const totalMs = slaHours * 60 * 60 * 1000;
        const elapsed = now - createdTime;
        const percentage = Math.min(100, Math.max(0, (elapsed / totalMs) * 100));

        return {
            totalMs: remainingMs,
            hours,
            minutes,
            seconds,
            isOverdue,
            percentage,
            slaHours,
        };
    }


    const escalationHandler = (item) => {
        let timer = getEscalationTime(item.created_at, item.priority);
        console.log({timer})
        if(item.status == 'Resolved' || item.status == 'Closed'){
            return item.status;
        }else{
            if(timer.isOverdue){
                props._escalate(item.id)
                return 'Overdue';
            }else{
                return `Remaining time before escalation ${timer.hours}hh,${timer.minutes}min,${timer.seconds}sec`;
            }
        }
    }

    const listIssuesHandler = () => {
        if (Object.keys(issuesList).length) {
            if(issuesList.result.length){
                return issuesList.result.map((item, i) => (
                    <tr key={i}>
                        <td>{item.title}</td>
                        <td>{item.description}</td>
                        <td>{item.priority}</td>
                        <td>{item.category}</td>
                        <td>{item.status}</td>
                        <td>
                            {escalationHandler(item)}
                        </td>
                        <td>
                            <Link to={`/showIssue/${item.id}`} variant="primary" type="button" className='btn btn-danger me-2'>
                                View
                            </Link>
                            <Link to={`/updateIssue/${item.id}`} variant="secondary" type="button" className='btn btn-secondary'>
                                Edit
                            </Link>
                        </td>
                    </tr>
                ));
            }else{
                return (
                    <tr>
                        <td colSpan={7} className='text-center'>No items found.</td>
                    </tr>
                )
            }
        }
    }

    const categoryHandler = () => {
        if (Object.keys(categories).length) {
            return categories.result.map((item, i) => (
                <Dropdown.Item key={item.id} onClick={(e) => filterIssues('category_id', item.id)}>{item.category}</Dropdown.Item>
            ));
        }
    }

    const filterIssues = (filterKey, filterVal) => {
        if(filterVal == 'All'){
            filterKey = '';
            filterVal = '';
        }
        setFilterBy(filterKey)
        setFilterValue(filterVal)
    }

    return (
        <Container>
            <Row className="justify-content-md-center">
                <Col md="auto" md={10}>
                    <Row>
                        <Col>
                            <h1 className='mt-5 mb-4'>Issue Tracker</h1>
                        </Col>
                        <Col className='text-end'>
                            <Link to={`/createIssue`} variant="secondary" type="button" className='btn btn-success mt-5'>
                                Create new Issue
                            </Link>
                        </Col>
                    </Row>
                    <Table striped bordered hover>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Description</th>
                                <th>
                                    <DropdownButton as={ButtonGroup} variant='' title='Priority'>
                                        <Dropdown.Item onClick={(e) => filterIssues('priority', 'All')}>All</Dropdown.Item>
                                        <Dropdown.Item onClick={(e) => filterIssues('priority', 'Low')}>Low</Dropdown.Item>
                                        <Dropdown.Item onClick={(e) => filterIssues('priority', 'Medium')}>Medium</Dropdown.Item>
                                        <Dropdown.Item onClick={(e) => filterIssues('priority', 'High')}>High</Dropdown.Item>
                                        <Dropdown.Item onClick={(e) => filterIssues('priority', 'Critical')}>Critical</Dropdown.Item>
                                    </DropdownButton>
                                </th>
                                <th>
                                    <DropdownButton as={ButtonGroup} variant='' title='Category'>
                                        <Dropdown.Item onClick={(e) => filterIssues('category_id', 'All')}>All</Dropdown.Item>
                                        {categoryHandler()}
                                    </DropdownButton>
                                </th>
                                <th>
                                    <DropdownButton as={ButtonGroup} variant='' title='Status'>
                                        <Dropdown.Item onClick={(e) => filterIssues('status', 'All')}>All</Dropdown.Item>
                                        <Dropdown.Item onClick={(e) => filterIssues('status', 'Open')}>Open</Dropdown.Item>
                                        <Dropdown.Item onClick={(e) => filterIssues('status', 'In-progress')}>In-progress</Dropdown.Item>
                                        <Dropdown.Item onClick={(e) => filterIssues('status', 'Resolved')}>Resolved</Dropdown.Item>
                                        <Dropdown.Item onClick={(e) => filterIssues('status', 'Closed')}>Closed</Dropdown.Item>
                                    </DropdownButton>
                                </th>
                                <th>Escalated</th>
                                <th className='col-2'>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {listIssuesHandler()}
                        </tbody>
                    </Table>    
                </Col>
            </Row>
        </Container>
    )
}


const mapStateToProps = (state, ownProps) => {
    return {
        issuesList: state.issues.issuesList,
        categories: state.issues.categories
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _getIssues: (data) => dispatch(
            _getIssues(data)
        ),
        _getCategory: () => dispatch(
            _getCategory()
        ),
        _escalate: (id) => dispatch(
            _escalate(id)
        )
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ListIssues)