import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

const NavigationBar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <Navbar bg="success" variant="dark" expand="lg" className="shadow">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          🥬 May I Help You...Mom!
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" className={isActive('/')}>
              Dashboard
            </Nav.Link>
            <Nav.Link as={Link} to="/vegetables" className={isActive('/vegetables')}>
              Manage Vegetables
            </Nav.Link>
            <Nav.Link as={Link} to="/view-vegetables" className={isActive('/view-vegetables')}>
              View Vegetables
            </Nav.Link>
            <Nav.Link as={Link} to="/spoiled" className={isActive('/spoiled')}>
              Spoiled Vegetables
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;