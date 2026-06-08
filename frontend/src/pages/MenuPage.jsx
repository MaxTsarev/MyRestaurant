import React from 'react';
import { useParams } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import MenuDetails from '../components/MenuDetails';

function MenuPage() {
    const { id } = useParams();

    return (
        <Container className="py-4">
            <MenuDetails menuId={id} />
        </Container>
    );
}

export default MenuPage;