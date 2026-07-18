import { useEffect, useState } from "react";
import { Table, Button, Pagination, Modal } from "react-bootstrap";
import api from "../../api/axiosInstance.js";
import toast from "react-hot-toast";
import ProductFormModal from "./ProductFormModal";
import { PlusCircle, Edit2, Trash2 } from "lucide-react";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const perPage = 10;
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  async function fetchProducts() {
    try {
      const res = await api.get("/products");
      setProducts(Array.isArray(res.data) ? res.data : res.data.products || []);
    } catch (err) {
      toast.error("Failed to fetch products");
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function openCreate() {
    setEditing(null);
    setShowForm(true);
  }

  function openEdit(p) {
    setEditing(p);
    setShowForm(true);
  }

  async function handleDelete(id) {
    if (!confirm("Delete this product?")) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success("Deleted");
      fetchProducts();
    } catch (err) {
      toast.error("Delete failed");
    }
  }

  const total = products.length;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const visible = products.slice((page - 1) * perPage, page * perPage);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center">
        <h4>Products</h4>
        <Button onClick={openCreate} variant="success">
          <PlusCircle size={16} /> Add Product
        </Button>
      </div>
      <Table striped bordered hover responsive className="mt-3">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {visible.map((p) => (
            <tr key={p._id || p.id}>
              <td>{p.title}</td>
              <td>{p.category}</td>
              <td>${p.price}</td>
              <td>{p.stock}</td>
              <td>{p.rating}</td>
              <td>
                <Button size="sm" variant="outline-primary" onClick={() => openEdit(p)} className="me-2">
                  <Edit2 size={14} />
                </Button>
                <Button size="sm" variant="outline-danger" onClick={() => handleDelete(p._id || p.id)}>
                  <Trash2 size={14} />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <div className="d-flex justify-content-end">
        <Pagination>
          <Pagination.Prev onClick={() => setPage((s) => Math.max(1, s - 1))} />
          {Array.from({ length: pages }).map((_, i) => (
            <Pagination.Item key={i} active={i + 1 === page} onClick={() => setPage(i + 1)}>
              {i + 1}
            </Pagination.Item>
          ))}
          <Pagination.Next onClick={() => setPage((s) => Math.min(pages, s + 1))} />
        </Pagination>
      </div>

      <ProductFormModal
        show={showForm}
        onHide={() => setShowForm(false)}
        product={editing}
        onSaved={fetchProducts}
      />
    </div>
  );
}
