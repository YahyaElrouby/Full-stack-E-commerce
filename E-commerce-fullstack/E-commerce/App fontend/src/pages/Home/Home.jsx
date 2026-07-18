import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EcommercePage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-light py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="display-4 fw-bold mb-4">
                Elevate Your Look with Personalized{' '}
                <span className="text-success">Fashion</span>
              </h1>
              <p className="lead text-muted mb-4">
                Discover the latest trends curated just for you. Browse our premium hoodie collection, tailored to your everyday adventures.
              </p>
              <Button variant="success" size="lg" className="rounded-pill px-4" as={Link} to="/products">
                Shop Now
              </Button>
            </Col>
            <Col md={6}>
              <div className="p-5 rounded-4" style={{ background: 'linear-gradient(135deg, #ffc0cb 0%, #ffb6c1 100%)', minHeight: '400px' }}>
                <div className="d-flex align-items-center justify-content-center h-100 bg-white bg-opacity-25 rounded-3">
                  <span className="text-white fs-4 fw-semibold">Model Image</span>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* New Collection Section */}
      <section className="py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">New Collection</h2>
            <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
              Everyday made better. Our fresh take on classic styles. Well priced new colors and fits designed just for you.
            </p>
          </div>

          <Row className="g-4">
            {/* Product Card 1 */}
            <Col lg={4} md={6}>
              <Card className="border-0 shadow-sm h-100 position-relative">
                <Button 
                  variant="success" 
                  className="position-absolute top-0 end-0 m-3 rounded-circle p-2" 
                  style={{ width: '40px', height: '40px', zIndex: 10 }}
                >
                  <Heart size={20} />
                </Button>
                <div 
                  className="d-flex align-items-center justify-content-center rounded-top" 
                  style={{ background: 'linear-gradient(135deg, #ffc0cb 0%, #ffb6c1 100%)', height: '320px' }}
                >
                  <span className="text-secondary">Product Image</span>
                </div>
                <Card.Body>
                  <Card.Title className="fw-semibold">Brown Hoodie</Card.Title>
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="mb-0 fw-bold">850 LE</h5>
                    <div className="d-flex align-items-center">
                      <Star size={16} className="text-warning" fill="currentColor" />
                      <small className="ms-1 text-muted">4.0</small>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            {/* Product Card 2 */}
            <Col lg={4} md={6}>
              <Card className="border-0 shadow-sm h-100 position-relative">
                <Button 
                  variant="success" 
                  className="position-absolute top-0 end-0 m-3 rounded-circle p-2" 
                  style={{ width: '40px', height: '40px', zIndex: 10 }}
                >
                  <Heart size={20} />
                </Button>
                <div 
                  className="d-flex align-items-center justify-content-center rounded-top" 
                  style={{ background: 'linear-gradient(135deg, #87ceeb 0%, #6eb5d4 100%)', height: '320px' }}
                >
                  <span className="text-secondary">Product Image</span>
                </div>
                <Card.Body>
                  <Card.Title className="fw-semibold">Baby Blue Hoodie</Card.Title>
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="mb-0 fw-bold">850 LE</h5>
                    <div className="d-flex align-items-center">
                      <Star size={16} className="text-warning" fill="currentColor" />
                      <small className="ms-1 text-muted">4.4</small>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            {/* Product Card 3 */}
            <Col lg={4} md={6}>
              <Card className="border-0 shadow-sm h-100 position-relative">
                <Button 
                  variant="success" 
                  className="position-absolute top-0 end-0 m-3 rounded-circle p-2" 
                  style={{ width: '40px', height: '40px', zIndex: 10 }}
                >
                  <Heart size={20} />
                </Button>
                <div 
                  className="d-flex align-items-center justify-content-center rounded-top" 
                  style={{ background: 'linear-gradient(135deg, #d3d3d3 0%, #a9a9a9 100%)', height: '320px' }}
                >
                  <span className="text-secondary">Product Image</span>
                </div>
                <Card.Body>
                  <Card.Title className="fw-semibold">Printed Hoodie</Card.Title>
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="mb-0 fw-bold">1000 LE</h5>
                    <div className="d-flex align-items-center">
                      <Star size={16} className="text-warning" fill="currentColor" />
                      <small className="ms-1 text-muted">4.5</small>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Testimonials Section */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="mb-4 mb-md-0">
              <div 
                className="rounded-4 d-flex align-items-center justify-content-center" 
                style={{ background: 'linear-gradient(135deg, #808080 0%, #696969 100%)', minHeight: '400px' }}
              >
                <span className="text-white fs-4 fw-semibold">Customer Image</span>
              </div>
            </Col>
            <Col md={6}>
              <Badge bg="success" className="text-uppercase mb-3">Testimonials</Badge>
              <h2 className="display-6 fw-bold mb-4">
                What Our Customers Say About Us
              </h2>
              <p className="text-muted">
                Absolutely love it! The fit is perfect, and the fabric feels heavenly. This is not just apparel, it's lifestyle upgrade—cozy, chic, and totally me. Whether I'm lounging at home or out with friends, this hoodie makes a statement. Can really feel the premium quality in every stitch. I've gotten so many compliments! Just love the minimalist design.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Promotional Banners */}
      <section className="py-5">
        <Container>
          <Row className="g-4">
            {/* Winter Collection Banner */}
            <Col md={6}>
              <Card className="border-0 rounded-4 overflow-hidden position-relative" style={{ minHeight: '320px' }}>
                <Card.Body className="position-relative" style={{ zIndex: 2 }}>
                  <p className="text-muted small fw-semibold mb-2">Winter Collection</p>
                  <h3 className="fw-bold mb-3">UP TO 50% OFF</h3>
                  <Button variant="success" className="rounded-pill" as={Link} to="/products">Shop Now</Button>
                  
                  <div className="position-absolute bottom-0 start-0 m-3 d-flex gap-2">
                    <div className="rounded" style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #d3d3d3 0%, #a9a9a9 100%)' }}></div>
                    <div className="rounded" style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #a9a9a9 0%, #808080 100%)' }}></div>
                  </div>
                </Card.Body>
                <div 
                  className="position-absolute top-0 end-0 h-100"
                  style={{ 
                    width: '50%',
                    background: 'linear-gradient(135deg, #ffb347 0%, #ff8c42 100%)',
                    clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0 100%)'
                  }}
                >
                  <div className="d-flex align-items-center justify-content-center h-100">
                    <span className="text-white">Model</span>
                  </div>
                </div>
              </Card>
            </Col>

            {/* Summer Collection Banner */}
            <Col md={6}>
              <Card className="border-0 rounded-4 overflow-hidden bg-dark text-white position-relative" style={{ minHeight: '320px' }}>
                <Card.Body className="position-relative" style={{ zIndex: 2 }}>
                  <p className="text-light small fw-semibold mb-2">Summer Collection</p>
                  <h3 className="fw-bold mb-3">UP TO 50% OFF</h3>
                  <Button variant="success" className="rounded-pill" as={Link} to="/products">Shop Now</Button>
                </Card.Body>
                <div className="position-absolute bottom-0 end-0 d-flex gap-3 pe-3">
                  <div className="rounded-top" style={{ width: '100px', height: '260px', background: 'linear-gradient(to top, #5a5a5a 0%, #3a3a3a 100%)' }}></div>
                  <div className="rounded-top" style={{ width: '100px', height: '260px', background: 'linear-gradient(to top, #4a4a4a 0%, #2a2a2a 100%)' }}></div>
                  <div className="rounded-top" style={{ width: '100px', height: '260px', background: 'linear-gradient(to top, #ff8c42 0%, #ff7028 100%)' }}></div>
                </div>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-5">
        <Container>
          <Row className="mb-4">
            <Col lg={3} md={6} className="mb-4 mb-lg-0">
              <h5 className="fw-bold mb-3">V-idea</h5>
              <p className="text-muted">Your fashion destination</p>
            </Col>
            <Col lg={3} md={6} className="mb-4 mb-lg-0">
              <h6 className="fw-semibold mb-3">Shop</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><a href="#" className="text-muted text-decoration-none">New Arrivals</a></li>
                <li className="mb-2"><a href="#" className="text-muted text-decoration-none">Best Sellers</a></li>
                <li className="mb-2"><a href="#" className="text-muted text-decoration-none">Sale</a></li>
              </ul>
            </Col>
            <Col lg={3} md={6} className="mb-4 mb-lg-0">
              <h6 className="fw-semibold mb-3">Company</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><a href="#" className="text-muted text-decoration-none">About Us</a></li>
                <li className="mb-2"><a href="#" className="text-muted text-decoration-none">Contact</a></li>
                <li className="mb-2"><a href="#" className="text-muted text-decoration-none">Careers</a></li>
              </ul>
            </Col>
            <Col lg={3} md={6}>
              <h6 className="fw-semibold mb-3">Support</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><a href="#" className="text-muted text-decoration-none">Help Center</a></li>
                <li className="mb-2"><a href="#" className="text-muted text-decoration-none">Shipping</a></li>
                <li className="mb-2"><a href="#" className="text-muted text-decoration-none">Returns</a></li>
              </ul>
            </Col>
          </Row>
          <div className="border-top border-secondary pt-4 text-center">
            <p className="text-muted mb-0">&copy; 2025 V-idea. All rights reserved.</p>
          </div>
        </Container>
      </footer>
    </div>
  );
}