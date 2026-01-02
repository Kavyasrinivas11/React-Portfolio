import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

function Header({ darkMode, setDarkMode }) {

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <Navbar expand="lg" fixed="top" style={{
      background: darkMode ? '#002850ff' : "#f2f2f2", transition: "0.3s ease",
      fontFamily: "'Poppins', sans-serif"
    }}>
      <Container className={darkMode ? "text-white" : "text-dark"}>

        <img
          src="https://static.vecteezy.com/system/resources/thumbnails/044/428/120/small_2x/business-woman-illustration-on-transparent-background-free-png.png"
          width="80px" height="80px" alt="logo" className="img-fluid"/>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-center">
          <Nav className="gap-5">
            <Link to="/" className={`fs-4 text-decoration-none ${darkMode ? "text-white" : "text-dark"}`}>Home</Link>
            <Link to="/projects" className={`fs-4 text-decoration-none ${darkMode ? "text-white" : "text-dark"}`}>Projects</Link>
            <Link to="/contact" className={`fs-4 text-decoration-none ${darkMode ? "text-white" : "text-dark"}`}>Contact</Link>
          </Nav>
        </Navbar.Collapse>

        <button onClick={toggleTheme}  className={`btn ${darkMode ? "btn-light" : "btn-dark"} ms-3`} >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

      </Container>
    </Navbar>
  );
}

export default Header;
