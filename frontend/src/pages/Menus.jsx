import React, { useState, useEffect } from 'react';
import {Container} from "react-bootstrap";
import MenuList from "../components/MenuList.jsx";
import { menuService } from '../services/api';

function Menus() {

    const [menus, setMenus] = useState([]);

    useEffect(() => {
        fetchMenus();
    }, []);

    const fetchMenus = async () => {
        try {
            const response = await menuService.getAllMenus();
            setMenus(response.data);
        } catch (err) {
            console.error('Error fetching menus:', err);
        } finally {
            console.error('Error fetching menus:');
        }
    };



    const handleDeleteMenu = async (id) => {
        if (window.confirm('Вы уверены, что хотите удалить это меню?')) {
            try {
                await menuService.deleteMenu(id);
                setMenus(menus.filter(menu => menu.id !== id));
            } catch (err) {
                console.error('Error deleting menu:', err);
            }
        }
    };


    return (
        <Container className="py-4">
            <MenuList
                menus={menus}
                onDelete={handleDeleteMenu}
                onMenuAdded={(newMenu) => setMenus([...menus, newMenu])}/>
        </Container>
    )
}

export default Menus;