// src/components/UserForm.js

import { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import InputGroup from 'react-bootstrap/InputGroup';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import axios from 'axios';

const UserForm = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    food: '',
    communication: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('https://jsonplaceholder.typicode.com/users', formData);
      console.log(response.data);
      setUser(response.data);
      setSubmitted(true);
      setError(null);
    } catch (err) {
      setError(`Error submitting the form. Please try again: ${err.message}`);
      setSubmitted(false);
    }
  };

  return (
    <Container className="mt-5">
      <h2>Create User</h2>

      {submitted && <Alert variant="success" dismissible>{user.name} created successfully!</Alert>}
      {error && <Alert variant="danger" dismissible>{error}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Row>
          <Col md="5">
            <Form.Group controlId="formName" className="mb-3">
              <Form.Label>First Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your first name"
                name="name"
                value={formData.fname}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>
          <Col md="5">
            <Form.Group controlId="formName" className="mb-3">
              <Form.Label>Last Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your last name"
                name="name"
                value={formData.lname}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md="5">
            <InputGroup className="mb-3" style={{ marginTop: '32px' }}>
              <InputGroup.Text>@</InputGroup.Text>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </InputGroup>
          </Col>
          <Col md="5">
            <InputGroup className="mb-3" style={{ marginTop: '32px' }}>
              <InputGroup.Text>*</InputGroup.Text>
              <Form.Control
                type="password"
                placeholder="Enter A Password"
                name="password"
                value={formData.password}
                // onChange={handleChange}
                required
              />
            </InputGroup>
          </Col>
        </Row>

        <Button variant="primary" type="submit" className="mt-3 btn-success">
          Submit
        </Button>
      </Form>
<br />
    </Container>
  );
}

export default UserForm;

