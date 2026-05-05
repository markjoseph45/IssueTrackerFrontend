import React, { useState, useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { connect } from 'react-redux';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { _showIssue } from '../../Store/Actions/Issues/IssuesActions';


const ShowIssue = (props) => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [issueData, setIssueData] = useState({});
            console.log({issueData})

    useEffect(() => {
        props._showIssue(id)
        .then(res => {
            setIssueData(res.data.result)
        })
    }, [id]);

    return (
        <Container>
            <Row className="justify-content-md-center">
                <Col md="auto" md={5}>
                    <h1 className='mt-5'>Show Issue</h1>

                    <Form>
                    
                    <Form.Group className="mb-3" controlId="formBasicTtitle">
                        <Form.Label>Title</Form.Label>
                        <Form.Control type="text" placeholder="Enter Title" value={issueData.title} readOnly disabled />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicDescription">
                        <Form.Label>Description</Form.Label>
                        <Form.Control as="textarea" placeholder="Enter Description"
                        value={issueData.description} readOnly disabled />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicCheckbox">
                        <Form.Label>Priority</Form.Label>
                        <Form.Select aria-label="Default select example" value={issueData.priority} 
                        readOnly disabled>
                        <option>Select</option>
                        <option value="Low" >Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                        <option value="Critical">Critical</option>
                        </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicDescription">
                        <Form.Label>Category</Form.Label>
                        <Form.Control as="textarea" placeholder="Enter Description"
                        value={issueData.category} readOnly disabled />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicCheckbox">
                        <Form.Label>Status</Form.Label>
                        <Form.Select aria-label="Default select example"
                        value={issueData.status}
                        readOnly disabled>
                        <option>Select</option>
                        <option value="Open">Open</option>
                        <option value="In-progress">In-progress</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Closed">Closed</option>
                        </Form.Select>
                    </Form.Group>

                    <Link to={`/`} variant="primary" type="button" className='btn btn-danger me-2'>
                        Go back
                    </Link>
                    <Link to={`/updateIssue/${issueData.id}`} variant="secondary" type="button" className='btn btn-secondary'>
                        Edit
                    </Link>
                </Form>

                    
                </Col>
            </Row>
        </Container>
    )
}


const mapStateToProps = (state, ownProps) => {
    return {
        categories: state.issues.categories,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        _showIssue: (id) => dispatch(
            _showIssue(id)
        )
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ShowIssue)