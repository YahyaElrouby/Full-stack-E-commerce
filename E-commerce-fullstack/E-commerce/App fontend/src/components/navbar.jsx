import { Navbar, Nav, Container, Form, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { BiLogOut } from "react-icons/bi";
import toast from "react-hot-toast";
import { clearUser } from "../store/slices/userSlice";



export default function NavigationBar() {
  const { isLoggedIn, user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();


  function handleLogout(ev) {
    dispatch(clearUser());
    navigate("/");
    toast.success("logged out");
  }



  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand href="#home">MyBrand</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link to="/" as={Link}>
              Home
            </Nav.Link>

            {isLoggedIn && (
              <Button
                variant="outline-light"
                onClick={handleLogout}
                className="border-0"
              >
                <BiLogOut size={20} />
              </Button>
            )}
            {!isLoggedIn && (
              <>
                <Nav.Link to="/login" as={Link}>
                  Login
                </Nav.Link>
                <Nav.Link to="/register" as={Link}>
                  Register
                </Nav.Link>
              </>
            )}
            <Nav.Link to="/products" as={Link}>
              Products
            </Nav.Link>
            <Nav.Link to="/cart" as={Link}>
              Cart
            </Nav.Link>

            {isLoggedIn && user && (user.role === "admin" || user.role === "superadmin") && (
              <Nav.Link to="/admin" as={Link}>
                Admin
              </Nav.Link>
            )}

            <Nav.Link to="/contact" as={Link}>
              Contact
            </Nav.Link>
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-light">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
