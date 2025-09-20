import React from "react";
import { FaInstagram, FaFacebookF, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
    let today = new Date()
    return (
        <footer className="bg-dark text-light py-3 footer mt-lg-5">
            <Container>
                <Row className="align-items-center">
                    <Col xs={12} md={6} className="text-right">
                        <p className="mb-0">
                           
                            <a > Terms & Conditions</a> | 
                            <a > Privacy Policy</a> | 
                            <a > Security</a> |
							  Tyagi Internationals  {new Date().getFullYear()} &copy;
                        </p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}

export default Footer;
