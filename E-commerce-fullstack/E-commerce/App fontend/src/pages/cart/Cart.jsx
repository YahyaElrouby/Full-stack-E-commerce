import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Image,
  Form,
  Badge,
} from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, increaseQuantity, decreaseQuantity, clearCart } from "../../store/slices/cartSlice";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axiosInstance";

const CartPage = () => {
  const { cartItems, totalPrice } = useSelector((state) => state.cart);
  const { isLoggedIn } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [placingOrder, setPlacingOrder] = useState(false);

  async function handleCheckout() {
    if (!isLoggedIn) {
      toast.error("Please log in to checkout");
      navigate("/login");
      return;
    }

    try {
      setPlacingOrder(true);
      const items = cartItems.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      }));
      await api.post("/orders", { items });
      dispatch(clearCart());
      toast.success("Order placed successfully!");
      navigate("/");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not place order");
    } finally {
      setPlacingOrder(false);
    }
  }

  if (cartItems.length === 0) {
    return (
      <Container className="py-5 text-center">
        <h2>Your cart is empty</h2>
        <Link to="/products">
          <Button variant="primary" size="lg" className="mt-3">
            Continue Shopping
          </Button>
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h1 className="mb-4">Shopping Cart</h1>

      <Row>
        <Col lg={8}>
          {cartItems.map((item) => (
            <Card className="mb-3 shadow-sm" key={item.id}>
              <Card.Body>
                <Row className="align-items-center">
                  <Col xs={3} md={2}>
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      rounded
                      style={{ width: "100%", maxHeight: "100px", objectFit: "cover" }}
                    />
                  </Col>

                  <Col xs={9} md={5}>
                    <h5 className="mb-1">{item.title}</h5>
                    <p className="text-muted mb-1">
                      <small>Stock: {item.stock} left</small>
                    </p>
                    <p className="fw-bold mb-0">${item.price}</p>
                  </Col>

                  <Col xs={6} md={3} className="text-center">
                    <div className="d-flex align-items-center justify-content-center">
                      <Button
                        size="sm"
                        variant="outline-secondary"
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                      >
                        −
                      </Button>
                      <Form.Control
                        type="text"
                        value={item.quantity}
                        readOnly
                        className="mx-2 text-center"
                        style={{ width: "60px" }}
                      />
                      <Button
                        size="sm"
                        variant="outline-secondary"
                        onClick={() => dispatch(increaseQuantity(item.id))}
                        disabled={item.quantity >= item.stock}
                      >
                        +
                      </Button>
                    </div>
                  </Col>

                  <Col xs={6} md={2} className="text-end">
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      Remove
                    </Button>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))}
        </Col>

        <Col lg={4}>
          <Card className="shadow">
            <Card.Header>Order Summary</Card.Header>
            <Card.Body>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <strong>${totalPrice.toFixed(2)}</strong>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Shipping</span>
                <span className="text-success">Free</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <h5>Total</h5>
                <h5>${totalPrice.toFixed(2)}</h5>
              </div>

              <Button
                variant="success"
                size="lg"
                className="w-100 my-3"
                onClick={handleCheckout}
                disabled={placingOrder}
              >
                {placingOrder ? "Placing order..." : "Proceed to Checkout"}
              </Button>

              <Button
                variant="outline-danger"
                className="w-100"
                onClick={() => {
                  dispatch(clearCart());
                  toast.success("Cart cleared!");
                }}
              >
                Clear Cart
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CartPage;