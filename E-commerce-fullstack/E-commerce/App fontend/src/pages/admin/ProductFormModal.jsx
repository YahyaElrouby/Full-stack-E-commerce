import { useEffect, useState } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import api from "../../api/axiosInstance.js";
import toast from "react-hot-toast";

export default function ProductFormModal({ show, onHide, onSaved, product }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    price: 0,
    discountPercentage: 0,
    rating: 0,
    stock: 0,
    brand: "",
    thumbnail: "",
    images: [],
    tags: [],
  });

  useEffect(() => {
    if (product) setForm({ ...product });
    else
      setForm({
        title: "",
        description: "",
        category: "",
        price: 0,
        discountPercentage: 0,
        rating: 0,
        stock: 0,
        brand: "",
        thumbnail: "",
        images: [],
        tags: [],
      });
  }, [product, show]);

  function change(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (product && product._id) {
        await api.put(`/products/${product._id}`, form);
        toast.success("Product updated");
      } else {
        await api.post(`/products`, form);
        toast.success("Product created");
      }
      onSaved();
      onHide();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Request failed");
    }
  }

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>{product ? "Edit Product" : "Add Product"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-2">
                <Form.Label>Title</Form.Label>
                <Form.Control name="title" value={form.title} onChange={change} required />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Category</Form.Label>
                <Form.Control name="category" value={form.category} onChange={change} />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Price</Form.Label>
                <Form.Control type="number" name="price" value={form.price} onChange={change} />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Stock</Form.Label>
                <Form.Control type="number" name="stock" value={form.stock} onChange={change} />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-2">
                <Form.Label>Brand</Form.Label>
                <Form.Control name="brand" value={form.brand} onChange={change} />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Rating</Form.Label>
                <Form.Control type="number" step="0.1" name="rating" value={form.rating} onChange={change} />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Thumbnail URL</Form.Label>
                <Form.Control name="thumbnail" value={form.thumbnail} onChange={change} />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Tags (comma separated)</Form.Label>
                <Form.Control name="tags" value={form.tags?.join?.(",") || ""} onChange={(e)=>setForm(s=>({...s,tags: e.target.value.split(",").map(t=>t.trim()).filter(Boolean)}))} />
              </Form.Group>
            </Col>
          </Row>
          <Form.Group className="mb-2">
            <Form.Label>Description</Form.Label>
            <Form.Control as="textarea" rows={3} name="description" value={form.description} onChange={change} />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Save
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
