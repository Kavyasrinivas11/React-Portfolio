import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function Footer({ darkMode }) {
  return (
    <footer style={{   background: darkMode? " #002850ff": "#f2f2f2", color: darkMode ? "white" : "black", padding: "20px 0",
        fontFamily: "'Poppins', sans-serif" }}  >
      <Container>
        <Row className="text-center">
          <Col>
            <p className="mb-1 fw-bold fs-4 "> Designed and Developed by Kavya</p>
            <p style={{ fontSize: "18px", opacity: 0.8, marginTop: "10px" }}>Copyright © {new Date().getFullYear()} 
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;