import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Badge,
  Pagination,
} from "react-bootstrap";
import { Heart, Star, Filter, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/slices/cartSlice";
import api from "../../api/axiosInstance";

export default function products() {
  const [skip, setSkip] = useState(0);
  const [products, setProducts] = useState([]);
  const [totalSkips, setTotalSkips] = useState(0);

  const dispatch = useDispatch();


  const fetchProducts = async () => {
    try {
      const response = await api.get(`/products?limit=10&skip=${skip}`);
      setProducts(response.data.products);
      setTotalSkips(Math.ceil(response.data.total / 10));
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, [skip]);

  console.log(totalSkips);

  return (
    <div className="bg-light min-vh-100">
      {/* Page Header */}
      <section className="bg-white py-4 mb-4 shadow-sm">
        <Container>
          <Row>
            <Col className="align-items-center text-center">
              <h1 className="display-5 fw-bold mb-2 ">Our Products</h1>
              <p className="text-muted mb-0">
                Discover our complete collection of premium fashion
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <Container>
        {/* Products Grid */}
        <Row className="d-flex justify-content-center">
          <Col lg={9}>
            {/* Sort Bar */}
            <div className="d-flex justify-content-between align-items-center mb-4 bg-white p-3 rounded shadow-sm">
              <p className="text-muted mb-0">
                Showing <strong>{products.length}</strong> products
              </p>
              <Form.Select style={{ width: "auto" }}>
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
                <option>Best Rating</option>
              </Form.Select>
            </div>

            {/* Products Grid */}

            <Row className="g-4">
              {products.map((product) => (
                <Col key={product.id} lg={4} md={6}>
                  <Card className="border-0 shadow-sm h-100 position-relative">
                    {/* Sale Badge */}
                    {product.sale && (
                      <Badge
                        bg="danger"
                        className="position-absolute top-0 start-0 m-3"
                        style={{ zIndex: 10 }}
                      >
                        SALE
                      </Badge>
                    )}

                    {/* Wishlist Button */}
                    <Button
                      variant="light"
                      className="position-absolute top-0 end-0 m-3 rounded-circle p-2 shadow-sm"
                      style={{ width: "40px", height: "40px", zIndex: 10 }}
                    >
                      <Heart size={18} />
                    </Button>

                    {/* Product Image - Replace with your API image */}
                    <Link
                      to={`/products/${product.id}`}
                      style={{ textDecoration: "none", color: "inherit" }}
                    >
                      <div
                        className="d-flex align-items-center justify-content-center rounded-top"
                        style={{
                          background: product.thumbnail
                            ? `url(${product.thumbnail})`
                            : "linear-gradient(135deg, #e0e0e0 0%, #bdbdbd 100%)",
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                          height: "280px",
                        }}
                      >
                        {!product.thumbnail && (
                          <span className="text-muted">Product Image</span>
                        )}
                      </div>
                    </Link>

                    <Card.Body>
                      {/* Category */}
                      <Badge bg="light" text="dark" className="mb-2">
                        {product.category || "Category"}
                      </Badge>

                      {/* Product Name */}
                      <Card.Title className="fw-semibold mb-2">
                        {product.title || "Product Name"}
                      </Card.Title>

                      {/* Rating */}
                      <div className="d-flex align-items-center mb-3">
                        <div className="d-flex me-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={
                                i < Math.floor(product.rating || 0)
                                  ? "text-warning"
                                  : "text-muted"
                              }
                              fill={
                                i < Math.floor(product.rating || 0)
                                  ? "currentColor"
                                  : "none"
                              }
                            />
                          ))}
                        </div>
                      </div>

                      {/* Price */}
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div>
                          <h5 className="mb-0 fw-bold text-success">
                            {product.price || 0} LE
                          </h5>
                          {product.oldPrice && (
                            <small className="text-muted text-decoration-line-through">
                              {product.oldPrice} LE
                            </small>
                          )}
                        </div>
                        {product.oldPrice && (
                          <Badge bg="success">
                            -
                            {Math.round(
                              ((product.oldPrice - product.price) /
                                product.oldPrice) *
                                100
                            )}
                            %
                          </Badge>
                        )}
                      </div>

                      {/* Add to Cart Button */}
                      {product.stock > 0 ? (
                        <Button
                          variant="success"
                          className="w-100 rounded-pill"
                          onClick={() => {dispatch(addToCart(product))
                              toast.success("Added to cart!");
                              
                           
                          }}
                        >
                          <ShoppingCart size={18} className="me-2" />
                          Add to Cart
                        </Button>
                      ) : (
                        <Button
                          variant="secondary"
                          className="w-100 rounded-pill"
                          disabled
                        >
                          Out of Stock
                        </Button>
                      )}
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            {/* Empty State - shown when no products */}
            {products.length === 0 && (
              <div className="text-center py-5">
                <div className="mb-4">
                  <ShoppingCart size={64} className="text-muted" />
                </div>
                <h4 className="text-muted mb-2">No products found</h4>
                <p className="text-muted">
                  Try adjusting your filters or check back later
                </p>
              </div>
            )}

            {/* Pagination */}
            {products.length > 0 && (
              <div className="d-flex justify-content-center mt-5">
                <nav>
                  <ul className="pagination">
                    {new Array(totalSkips).fill(1).map((_, index) => (
                      <Pagination.Item
                        key={index}
                        onClick={() => setSkip(index * 10)}
                      >
                        {index + 1}
                      </Pagination.Item>
                    ))}
                  </ul>
                </nav>
              </div>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
}
