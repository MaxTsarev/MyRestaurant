import React from 'react';
import { Container } from 'react-bootstrap';

function Footer() {
    return (
        <footer className="text-light py-4 mt-auto">
            <Container className="text-center">
                <p className="mb-2">
                    © 2026 My Restaurant. Все права защищены.
                </p>
                <p className="mb-0 small">
                    Сделано с любовью для настоящих гурманов
                </p>
            </Container>
        </footer>
    )
}

export default Footer;