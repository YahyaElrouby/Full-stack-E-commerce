import { Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setUser } from "../../store/slices/userSlice";
import api from "../../api/axiosInstance";

export default function login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const usernameRef = useRef();
  const userpasswordRef = useRef();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(ev) {
    ev.preventDefault();

    const data = {
      username: usernameRef.current.value,
      password: userpasswordRef.current.value,
    };

    try {
      setLoading(true);
      const response = await api.post("/auth/login", data);
      dispatch(setUser({ user: response.data.user, token: response.data.token }));
      toast.success(`Welcome back, ${response.data.user.username}!`);
      navigate("/");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container>
        <Row className="justify-content-center align-items-center">
          <Col md={6} lg={5} xl={4}>
            <Card className="shadow-lg border-0">
              <Card.Body className="p-5">
                <div className="text-center mb-4">
                  <h2 className="fw-bold text-dark">Welcome Back</h2>
                  <p className="text-muted">Sign in to your account</p>
                </div>

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3" controlId="formEmail">
                    <Form.Label>Username</Form.Label>
                    <Form.Control
                      type="text"
                      ref={usernameRef}
                      placeholder="Enter your username"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      ref={userpasswordRef}
                      placeholder="Enter your password"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formCheckbox">
                    <Form.Check type="checkbox" label="Remember me" />
                  </Form.Group>

                  <Button
                    variant="info"
                    type="submit"
                    className="w-100 mb-3 text-white"
                    size="lg"
                    disabled={loading}
                  >
                    {loading ? "Signing in..." : "Sign In"}
                  </Button>

                  <div className="text-center">
                    <a
                      href="#"
                      className="text-decoration-none small text-info"
                    >
                      Forgot password?
                    </a>
                  </div>
                </Form>

                <hr className="my-4" />

                <div className="text-center">
                  <p className="text-muted small mb-0">
                    Don't have an account?{" "}
                    <Link
                      to="/register"
                      className="text-decoration-none fw-bold"
                    >
                      Sign Up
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
