import React from 'react'
import {Container} from "react-bootstrap";
import DishList from "../components/DishList.jsx";

function Dishes() {
    return (
        <Container className="py-4">
            <DishList />
        </Container>
    )
}

export default Dishes;