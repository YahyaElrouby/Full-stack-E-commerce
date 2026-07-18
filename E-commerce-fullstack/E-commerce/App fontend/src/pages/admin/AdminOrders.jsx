import { useEffect, useState } from "react";
import { Table, Button, Form } from "react-bootstrap";
import api from "../../api/axiosInstance.js";
import toast from "react-hot-toast";
import OrderDetailsModal from "./OrderDetailsModal";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [viewOrder, setViewOrder] = useState(null);

  async function fetchOrders() {
    try {
      const res = await api.get("/orders");
      setOrders(Array.isArray(res.data) ? res.data : res.data.orders || []);
    } catch (err) {
      toast.error("Failed to load orders");
    }
  }

  useEffect(() => {
    fetchOrders();
  }, []);

  async function updateStatus(id, status) {
    try {
      await api.put(`/orders/${id}/status`, { status });
      toast.success("Status updated");
      fetchOrders();
    } catch (err) {
      toast.error("Update failed");
    }
  }

  return (
    <div>
      <h4>Orders</h4>
      <Table striped bordered hover responsive className="mt-3">
        <thead>
          <tr>
            <th>User</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id || o.id}>
              <td>{o.user?.username || o.user}</td>
              <td>{o.items?.length || 0}</td>
              <td>${o.totalPrice}</td>
              <td>
                <Form.Select value={o.status} onChange={(e) => updateStatus(o._id || o.id, e.target.value)}>
                  <option value="pending">pending</option>
                  <option value="processing">processing</option>
                  <option value="shipped">shipped</option>
                  <option value="delivered">delivered</option>
                  <option value="cancelled">cancelled</option>
                </Form.Select>
              </td>
              <td>{new Date(o.createdAt).toLocaleString()}</td>
              <td>
                <Button size="sm" onClick={() => setViewOrder(o)}>
                  View
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <OrderDetailsModal show={!!viewOrder} onHide={() => setViewOrder(null)} order={viewOrder} />
    </div>
  );
}
