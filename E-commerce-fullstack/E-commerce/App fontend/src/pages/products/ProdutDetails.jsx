import React, { useEffect, useState } from 'react'; // Added useState
import { Container, Row, Col, Card, Button, Badge, Form } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Heart, ShoppingCart, Star, Truck, Shield, RefreshCw } from 'lucide-react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import api from '../../api/axiosInstance';
import { addToCart } from '../../store/slices/cartSlice';

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [productdata, setProductdata] = useState({}); // Changed to object
  const [loading, setLoading] = useState(true);
  const[mainImage, setMainImage]=useState("");

  async function fetchProductDetails() {
    try {
      setLoading(true);
      const response = await api.get(`/products/${id}`);
      setProductdata(response.data); // backend returns the product object directly
      setMainImage(response.data.thumbnail);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-light min-vh-100 py-5">
      <Container>
        <Row>
          {/* Product Images */}
          <Col lg={6} className="mb-4">
            <Card className="border-0 shadow-sm mb-3">
              <div 
                className="d-flex align-items-center justify-content-center" 
                style={{ 
                  background: productdata.thumbnail ? `url(${mainImage})` : 'linear-gradient(135deg, #e0e0e0 0%, #bdbdbd 100%)',
                  backgroundSize: ' cover',
                  backgroundPosition: 'center',
                  height: '500px',
                  borderRadius: '8px'
                }}
              >
                {!productdata.thumbnail && (
                  <span className="text-muted fs-4">Product Image</span>
                )}
              </div>
            </Card>

            {/* Thumbnail Images */}
            <Row className="g-2">
              {productdata.images && productdata.images.slice(0, 4).map((img, index) => ( 
                <Col xs={3} key={index}>
                  <div 
                  onClick = {() => setMainImage(img)}
                    className="border rounded" 
                    style={{ 
                      background: img ? `url(${img})` : 'linear-gradient(135deg, #e0e0e0 0%, #bdbdbd 100%)',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      height: '100px',
                      cursor: 'pointer'
                    }}
                  />
                </Col>
              ))}
            </Row>
          </Col>

          {/* Product Info */}
          <Col lg={6}>
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-4">
                {/* Category & Stock */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <Badge bg="light" text="dark">{productdata.category || 'Category'}</Badge>
                  {productdata.stock > 0 ? (
                    <Badge bg="success">In Stock ({productdata.stock})</Badge>
                  ) : (
                    <Badge bg="danger">Out of Stock</Badge>
                  )}
                </div>

                {/* Product Name */}
                <h2 className="fw-bold mb-3">{productdata.title}</h2>

                {/* Brand */}
                {productdata.brand && (
                  <p className="text-muted mb-3">Brand: <strong>{productdata.brand}</strong></p>
                )}

                {/* Rating */}
                <div className="d-flex align-items-center mb-4">
                  <div className="d-flex me-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={i < Math.floor(productdata.rating || 0) ? 'text-warning' : 'text-muted'}
                        fill={i < Math.floor(productdata.rating || 0) ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                  <span className="text-muted">
                    {productdata.rating || 0} ({productdata.reviews?.length || 0} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <h3 className="text-success fw-bold mb-2">
                    ${productdata.price}
                    {productdata.discountPercentage && (
                      <>
                        <span className="text-muted text-decoration-line-through fs-5 ms-3">
                          ${(productdata.price / (1 - productdata.discountPercentage / 100)).toFixed(2)}
                        </span>
                        <Badge bg="danger" className="ms-2">
                          -{productdata.discountPercentage}% OFF
                        </Badge>
                      </>
                    )}
                  </h3>
                </div>

                {/* Description */}
                <div className="mb-4">
                  <h5 className="fw-semibold mb-3">Description</h5>
                  <p className="text-muted">{productdata.description}</p>
                </div>

                {/* Dimensions (if available) */}
                {productdata.dimensions && (
                  <div className="mb-4">
                    <h6 className="fw-semibold mb-2">Dimensions</h6>
                    <p className="text-muted small">
                      {productdata.dimensions.width} x {productdata.dimensions.height} x {productdata.dimensions.depth} cm
                    </p>
                  </div>
                )}

                {/* Weight */}
                {productdata.weight && (
                  <div className="mb-4">
                    <h6 className="fw-semibold mb-2">Weight</h6>
                    <p className="text-muted small">{productdata.weight} kg</p>
                  </div>
                )}

                {/* Quantity */}
                <div className="mb-4">
                  <h6 className="fw-semibold mb-3">Quantity</h6>
                  <div className="d-flex align-items-center">
                    <Button variant="outline-secondary">-</Button>
                    <Form.Control 
                      type="number" 
                      defaultValue="1" 
                      className="text-center mx-2" 
                      style={{ width: '80px' }}
                      min="1"
                      max={productdata.stock}
                    />
                    <Button variant="outline-secondary">+</Button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="d-flex gap-3 mb-4">
                  <Button 
                    variant="success" 
                    size="lg" 
                    className="flex-grow-1 rounded-pill"
                    disabled={productdata.stock === 0}
                    onClick={() => {
                      dispatch(addToCart(productdata));
                      toast.success("Added to cart!");
                    }}
                  >
                    <ShoppingCart size={20} className="me-2" />
                    {productdata.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                  <Button variant="outline-danger" size="lg" className="rounded-circle p-3">
                    <Heart size={24} />
                  </Button>
                </div>

                {/* Features */}
                <Card className="bg-light border-0 mb-4">
                  <Card.Body>
                    <Row className="g-3">
                      <Col md={4} className="text-center">
                        <Truck size={32} className="text-success mb-2" />
                        <p className="mb-0 small fw-semibold">{productdata.shippingInformation || 'Free Shipping'}</p>
                        <small className="text-muted">Fast delivery</small>
                      </Col>
                      <Col md={4} className="text-center">
                        <Shield size={32} className="text-success mb-2" />
                        <p className="mb-0 small fw-semibold">{productdata.warrantyInformation || 'Warranty'}</p>
                        <small className="text-muted">Protected</small>
                      </Col>
                      <Col md={4} className="text-center">
                        <RefreshCw size={32} className="text-success mb-2" />
                        <p className="mb-0 small fw-semibold">{productdata.returnPolicy || 'Easy Returns'}</p>
                        <small className="text-muted">30-day policy</small>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>

                {/* Tags */}
                {productdata.tags && productdata.tags.length > 0 && (
                  <div>
                    <h6 className="fw-semibold mb-3">Tags</h6>
                    <div className="d-flex gap-2 flex-wrap">
                      {productdata.tags.map((tag, index) => (
                        <Badge key={index} bg="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Reviews Section */}
        {productdata.reviews && productdata.reviews.length > 0 && (
          <Row className="mt-5">
            <Col>
              <h3 className="fw-bold mb-4">Customer Reviews</h3>
              <Row className="g-4">
                {productdata.reviews.map((review, index) => (
                  <Col key={index} md={6}>
                    <Card className="border-0 shadow-sm h-100">
                      <Card.Body>
                        <div className="d-flex align-items-center mb-3">
                          <div className="d-flex me-2">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={14}
                                className={i < review.rating ? 'text-warning' : 'text-muted'}
                                fill={i < review.rating ? 'currentColor' : 'none'}
                              />
                            ))}
                          </div>
                          <strong className="me-2">{review.reviewerName}</strong>
                          <small className="text-muted">{new Date(review.date).toLocaleDateString()}</small>
                        </div>
                        <p className="text-muted mb-0">{review.comment}</p>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  );
}