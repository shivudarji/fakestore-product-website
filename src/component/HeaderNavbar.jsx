// components/HeaderNavbar.jsx
import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { FaShoppingCart, FaUser, FaHome, FaBox, FaSignOutAlt, FaBars } from 'react-icons/fa';
import '../styles/Navbar.scss';
import {  useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { MdOutlineLightMode } from "react-icons/md";
import { MdOutlineDarkMode } from "react-icons/md";

const HeaderNavbar = () => {
    const {  logout,toggleTheme,theme } = useAuth();
  const navigate = useNavigate(); 
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout =()=>{
    console.warn('logout')
      logout();
       navigate("/");
  }
console.warn('theme',theme)
  return (
    <Navbar 
      expand="lg" 
      className={`header-navbar ${scrolled ? 'scrolled' : ''}`}
      variant="dark"
    >
      <Container fluid className="navbar-container">
        <Navbar.Brand href="/" className="navbar-brand">
          <FaShoppingCart className="brand-icon" />
          <span className="brand-text">FakeStore</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav">
          <FaBars />
        </Navbar.Toggle>

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto navbar-nav">
            {/* <Nav.Item>
              <Nav.Link href="/" className="nav-link">
                <FaHome className="nav-icon" />
                Home
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link href="/products" className="nav-link">
                <FaBox className="nav-icon" />
                Products
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link href="/dashboard" className="nav-link">
                <FaUser className="nav-icon" />
                Dashboard
              </Nav.Link>
            </Nav.Item> */}
            <h4>Welcome, user</h4>
          </Nav>

          <div className="navbar-user">
            <div className="user-info">
              <div className="user-avatar">U</div>
              <span className="user-name">John Doe</span>
            </div>
            <Button type='button' className="logout-btn" onClick={handleLogout}>
              <FaSignOutAlt className="logout-icon" />
              Logout
            </Button>
          <Button onClick={toggleTheme} className='theme-btn'>
            {theme === 'light' ? <MdOutlineDarkMode />: <MdOutlineLightMode />}

    </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default HeaderNavbar;