import { Container, Row, Col, Nav } from "react-bootstrap";
import { Link, Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <Container fluid className="mt-4">
      <Row>
        <Col md={2} className="border-end">
          <Nav className="flex-column">
            <Nav.Link as={Link} to="/admin">
              Dashboard
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/products">
              Products
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/orders">
              Orders
            </Nav.Link>
          </Nav>
        </Col>
        <Col md={10}>
          <Outlet />
        </Col>
      </Row>
    </Container>
  );
}
