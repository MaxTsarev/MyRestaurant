import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Container, Navbar, Nav } from 'react-bootstrap';

function Header() {

    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
        <Navbar expand="lg" className="custom-navbar sticky-top">
            <Container>

                <Navbar.Brand as={Link} to="/" className="brand">
                    🍽️ My Restaurant
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav" />

                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto nav-links">

                        <Nav.Link
                            as={Link}
                            to="/"
                            className={isActive('/') ? 'nav-item active' : 'nav-item'}
                        >
                            Главная
                        </Nav.Link>

                        <Nav.Link
                            as={Link}
                            to="/menus"
                            className={isActive('/menus') ? 'nav-item active' : 'nav-item'}
                        >
                            Меню
                        </Nav.Link>

                        <Nav.Link
                            as={Link}
                            to="/dishes"
                            className={isActive('/dishes') ? 'nav-item active' : 'nav-item'}
                        >
                            Блюда
                        </Nav.Link>

                    </Nav>
                </Navbar.Collapse>

            </Container>
        </Navbar>
    );
}

export default Header;