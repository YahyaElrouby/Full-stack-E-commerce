import { Modal, Table } from "react-bootstrap";

export default function OrderDetailsModal({ show, onHide, order }) {
  if (!order) return null;
  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Order Details</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>
          <strong>User:</strong> {order.user?.username || order.user}
        </p>
        <Table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {order.items?.map((it, idx) => (
              <tr key={idx}>
                <td>{it.title || it.product?.title}</td>
                <td>{it.quantity || it.qty}</td>
                <td>${it.price}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Modal.Body>
    </Modal>
  );
}
