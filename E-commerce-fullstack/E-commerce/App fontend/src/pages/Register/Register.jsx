import { Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { useRef, useState } from "react";
import { setUser } from "../../store/slices/userSlice";
import toast from "react-hot-toast";
import api from "../../api/axiosInstance";

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const usernameRef = useRef();
  const userpasswordRef = useRef();
  const FirstNameRef = useRef();
  const LastNameRef = useRef();
  const emailRef = useRef();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(ev) {
    ev.preventDefault();

    const data = {
      username: usernameRef.current.value,
      password: userpasswordRef.current.value,
      firstName: FirstNameRef.current.value,
      lastName: LastNameRef.current.value,
      email: emailRef.current.value,
    };

    try {
      setLoading(true);
      const response = await api.post("/auth/register", data);
      dispatch(setUser({ user: response.data.user, token: response.data.token }));
      toast.success("Welcome!");
      navigate("/");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center">
      <Container>
        <Row className="justify-content-center my-5">
          <Col md={8} lg={6} xl={5}>
            <Card className="shadow-lg border-0">
              <Card.Body className="p-5">
                <div className="text-center mb-4">
                  <h2 className="fw-bold text-dark">Create Account</h2>
                  <p className="text-muted">Sign up to get started</p>
                </div>

                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3" controlId="formFirstName">
                        <Form.Label>First Name</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter first name"
                          ref={FirstNameRef}
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3" controlId="formLastName">
                        <Form.Label>Last Name</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter last name"
                          ref={LastNameRef}
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3" controlId="formEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Enter your email"
                      ref={emailRef}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formUsername">
                    <Form.Label>Username</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Choose a username"
                      ref={usernameRef}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Create a password"
                      ref={userpasswordRef}
                      required
                      minLength={6}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formTerms">
                    <Form.Check
                      type="checkbox"
                      label={
                        <span>
                          I agree to the{" "}
                          <Link
                            to="/"
                            className="text-decoration-none text-info"
                          >
                            Terms and Conditions
                          </Link>
                        </span>
                      }
                    />
                  </Form.Group>

                  <Button
                    variant="info"
                    type="submit"
                    className="w-100 mb-3 text-white"
                    size="lg"
                    disabled={loading}
                  >
                    {loading ? "Creating account..." : "Sign Up"}
                  </Button>
                </Form>

                <hr className="my-4" />

                <div className="text-center">
                  <p className="text-muted small mb-0">
                    Already have an account?{" "}
                    <Link to="/login" className="text-decoration-none fw-bold">
                      Login
                    </Link>
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
