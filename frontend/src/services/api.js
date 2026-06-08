import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Сервис для работы с меню
export const menuService = {
    getAllMenus: () => api.get('/menus'),
    getMenuById: (id) => api.get(`/menus/${id}`),
    createMenu: (menu) => api.post(`/menus`, menu),
    deleteMenu: (id) => api.delete(`/menus/${id}`),
    addDishToMenu: (menuId, dishId) => api.post(`/menus/${menuId}/dishes/${dishId}`),
    removeDishFromMenu: (menuId, dishId) => api.delete(`/menus/${menuId}/dishes/${dishId}`),
};

// Сервис для работы с блюдами
export const dishService = {
    getAllDishes: () => api.get('/dishes'),
    createDish: (dish) => api.post('/dishes', dish),
    deleteDish: (id) => api.delete(`/dishes/${id}`),
};

export default api;