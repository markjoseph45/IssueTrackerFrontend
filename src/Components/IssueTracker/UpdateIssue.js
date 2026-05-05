import React, { useState, useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { connect } from 'react-redux';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { _editIssue, _updateIssue, _getCategory } from '../../Store/Actions/Issues/IssuesActions';

const UpdateIssue = (props) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { categories } = props;
    const [issueData, setIssueData] = useState({});
    const [errors, setErrors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        props._getCategory()
    }, []);

    useEffect(() => {
        props._editIssue(id)
        .then(res => {
            setIssueData(res.data.result);
            console.log({res})
        })
    }, []);

    const categoryHandler = () => {
        if (Object.keys(categories).length) {
            return categories.result.map((item, i) => (
                <option value={item.id} key={item.id}>{item.category}</option>
            ));
        }
    }

    const errorsHandler = () => {
        if(errors.length){
            return (
                <div className='alert alert-danger'>
                    <ul>
                        {errors.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>
            );
        }
    }

    const successHandler = () => {
        if(success){
            return (
                <div className='alert alert-success'>
                    Successfully saved an issue!
                </div>
            );
        }
    }

    const submitHandler = (e) => {
        e.preventDefault();
        setLoading(true);
        props._updateIssue(issueData)
        .then(res => {
            setLoading(false);
            if(res.data.passed){
                setSuccess(true);
                navigate(`/`);
            }else{
                setErrors(res.data.errors)
            }
        })
    }
    

    return (
        <Container>
            <Row className="justify-content-md-center">
                <Col md="auto" md={5}>
                    <h1 className='mt-5'>Update Issue</h1>

                    {errorsHandler()}
                    {successHandler()}

                    <Form>

                        <Form.Group className="mb-3" controlId="formBasicTtitle">
                            <Form.Label>Title</Form.Label>
                            <Form.Control type="text" placeholder="Enter Title" value={issueData.title}
                            onChange={(e) => setIssueData({...issueData, title: e.target.value})} />
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formBasicDescription">
                            <Form.Label>Description</Form.Label>
                            <Form.Control as="textarea" placeholder="Enter Description"
                            value={issueData.description} onChange={(e) => setIssueData({...issueData, description: e.target.value})} />
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formBasicCheckbox">
                            <Form.Label>Priority</Form.Label>
                            <Form.Select aria-label="Default select example" value={issueData.priority} 
                            onChange={(e) => setIssueData({...issueData, priority: e.target.value})}>
                            <option>Select</option>
                            <option value="Low" >Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                            <option value="Critical">Critical</option>
                            </Form.Select>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formBasicCheckbox">
                            <Form.Label>Category</Form.Label>
                            <Form.Select aria-label="Default select example" value={issueData.category_id}
                            onChange={(e) => setIssueData({...issueData, category_id: e.target.value})}>
                            <option>Select</option>
                            {categoryHandler()}
                            </Form.Select>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formBasicCheckbox">
                            <Form.Label>Status</Form.Label>
                            <Form.Select aria-label="Default select example"
                            value={issueData.status}
                            onChange={(e) => setIssueData({...issueData, status: e.target.value})}>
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

                        <Button variant="primary" type="button" onClick={submitHandler}
                        disabled={loading? true: false}>
                            {loading ? 'Submitting...' : 'Submit'}
                        </Button>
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
        _getCategory: () => dispatch(
            _getCategory()
        ),
        _updateIssue: (data) => dispatch(
            _updateIssue(data)
        ),
        _editIssue: (id) => dispatch(
            _editIssue(id)
        ),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(UpdateIssue)