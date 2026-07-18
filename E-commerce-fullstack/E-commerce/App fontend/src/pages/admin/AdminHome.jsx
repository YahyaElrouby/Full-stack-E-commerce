import { useEffect, useState } from "react";
import api from "../../api/axiosInstance.js";
import { Card, Row, Col } from "react-bootstrap";

export default function AdminHome() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api
      .get("/products")
      .then((r) => setProducts(Array.isArray(r.data) ? r.data : r.data.products || []))
      .catch(() => {});
    api
      .get("/orders")
      .then((r) => setOrders(Array.isArray(r.data) ? r.data : r.data.orders || []))
      .catch(() => {});
  }, []);

  const totalProducts = Array.isArray(products) ? products.length : 0;
  const totalOrders = Array.isArray(orders) ? orders.length : 0;
  const totalRevenue = Array.isArray(orders) ? orders.reduce((sum, o) => sum + (o.totalPrice || 0), 0) : 0;

  return (
    <div>
      <h3>Admin Overview</h3>
      <Row className="mt-3">
        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>Total Products</Card.Title>
              <Card.Text>{totalProducts}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>Total Orders</Card.Title>
              <Card.Text>{totalOrders}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>Total Revenue</Card.Title>
              <Card.Text>${totalRevenue.toFixed(2)}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
