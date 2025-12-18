import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Image from 'react-bootstrap/Image';
import Row from 'react-bootstrap/Row';

function ShapeExample() {
  return (
    <Container>
      <Row>
        <Col>
          <Image src="https://placehold.co/4000x350" fluid />
        </Col>
        </Row>
      <Row>
        <Col xs={0} md={4}>
          <Image src="https://placehold.co/125" roundedCircle />
        </Col>
      </Row>
    </Container>
  );
}

export default ShapeExample;
