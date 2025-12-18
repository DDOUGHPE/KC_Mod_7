import { Col, Container, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';

function Btns() {
    return (
    <Container>
    <Row>
    <Col>
<Button variant="primary" type="submit" className="mt-3 btn-primary">
    Big Button
</Button>
    </Col>
    </Row>
    <Row>
        <Col>
<Button variant="secondary" type="submit" className="d-none d-md-block btn-secondary">
    Little Button
</Button>
        </Col>
    </Row>
    </Container>
    )
};
export default Btns;