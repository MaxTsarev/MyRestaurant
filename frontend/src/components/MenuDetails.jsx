import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Badge, Alert, Spinner, Form } from 'react-bootstrap';
import { menuService, dishService } from '../services/api';

function MenuDetails({ menuId }) {
    const navigate = useNavigate();
    const [menu, setMenu] = useState(null);
    const [allDishes, setAllDishes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedDish, setSelectedDish] = useState('');
    const [error, setError] = useState('');
    const [addingDish, setAddingDish] = useState(false); // Для предотвращения множественных запросов


    const fetchData = useCallback(async () => {
        if (!menuId) return;

        setLoading(true);
        setError('');

        try {
            const [menuRes, dishesRes] = await Promise.all([
                menuService.getMenuById(menuId),
                dishService.getAllDishes()
            ]);

            // Проверяем, что данные пришли в ожидаемом формате
            setMenu(menuRes.data || menuRes); // Некоторые сервисы возвращают сразу data
            setAllDishes(dishesRes.data || dishesRes);
        } catch (err) {
            console.error('Error fetching data:', err);
            setError(err.message || 'Ошибка загрузки данных');
        } finally {
            setLoading(false);
        }
    }, [menuId]); // Зависимость от menuId

    useEffect(() => {
        fetchData();
    }, [fetchData]); // Зависимость от fetchData

    const handleAddDish = async () => {
        if (!selectedDish || addingDish) return;

        setAddingDish(true);
        setError('');

        try {
            await menuService.addDishToMenu(menuId, selectedDish);
            await fetchData(); // Обновляем данные
            setSelectedDish('');
        } catch (err) {
            console.error('Error adding dish:', err);
            setError(err.message || 'Ошибка при добавлении блюда');
        } finally {
            setAddingDish(false);
        }
    };

    const handleRemoveDish = async (dishId) => {
        if (!window.confirm('Удалить блюдо из меню?')) return;

        setError('');

        try {
            await menuService.removeDishFromMenu(menuId, dishId);
            await fetchData(); // Обновляем данные
        } catch (err) {
            console.error('Error removing dish:', err);
            setError(err.message || 'Ошибка при удалении блюда');
        }
    };

    const formatTime = (time) => {
        if (!time) return '';
        return time.substring(0, 5);
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-2">Загрузка меню...</p>
            </div>
        );
    }

    if (error) {
        return (
            <Alert variant="danger" className="m-3">
                <Alert.Heading>Ошибка!</Alert.Heading>
                <p>{error}</p>
                <Button variant="outline-primary" onClick={fetchData}>
                    Попробовать снова
                </Button>
            </Alert>
        );
    }

    if (!menu) {
        return (
            <Alert variant="warning" className="m-3">
                Меню не найдено
            </Alert>
        );
    }

    const availableDishes = allDishes.filter(
        dish => !menu.dishes?.some(d => d.id === dish.id)
    );

    return (
        <>
            <Button
                variant="link"
                className="mb-3 text-decoration-none"
                onClick={() => navigate('/menus')}
            >
                ← Назад к списку
            </Button>

            <Card className="shadow-sm mb-4">
                <Card.Body>
                    <h1 className="h2 mb-3">{menu.name}</h1>
                    <Badge bg="info" className="mb-3 p-2">
                        ⏰ {formatTime(menu.timeFrom)} - {formatTime(menu.timeTo)}
                    </Badge>

                    <h3 className="h5 mt-4 mb-3">Блюда в меню:</h3>
                    {menu.dishes && menu.dishes.length > 0 ? (
                        <div className="d-flex flex-column gap-2">
                            {menu.dishes.map((dish) => (
                                <Card key={dish.id} className="border-0 bg-light">
                                    <Card.Body className="d-flex justify-content-between align-items-center p-3">
                                        <div>
                                            <span className="fw-bold me-3">{dish.name}</span>
                                            <Badge bg="secondary" className="me-2">{dish.type}</Badge>
                                            <span className="text-primary">{dish.price} ₽</span>
                                        </div>
                                        <Button
                                            variant="outline-danger"
                                            size="sm"
                                            onClick={() => handleRemoveDish(dish.id)}
                                            title="Удалить блюдо"
                                        >
                                            ×
                                        </Button>
                                    </Card.Body>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <Alert variant="info">В этом меню пока нет блюд</Alert>
                    )}
                </Card.Body>
            </Card>

            <Card className="shadow-sm">
                <Card.Header className="bg-primary text-white">
                    <h4 className="h6 mb-0">➕ Добавить блюдо</h4>
                </Card.Header>
                <Card.Body>
                    {availableDishes.length > 0 ? (
                        <>
                            <Form.Select
                                className="mb-3"
                                value={selectedDish}
                                onChange={(e) => setSelectedDish(e.target.value)}
                                disabled={addingDish}
                            >
                                <option value="">Выберите блюдо...</option>
                                {availableDishes.map((dish) => (
                                    <option key={dish.id} value={dish.id}>
                                        {dish.name} - {dish.price} ₽
                                    </option>
                                ))}
                            </Form.Select>
                            <Button
                                variant="success"
                                className="w-100"
                                onClick={handleAddDish}
                                disabled={!selectedDish || addingDish}
                            >
                                {addingDish ? (
                                    <>
                                        <Spinner
                                            as="span"
                                            animation="border"
                                            size="sm"
                                            role="status"
                                            aria-hidden="true"
                                            className="me-2"
                                        />
                                        Добавление...
                                    </>
                                ) : (
                                    'Добавить'
                                )}
                            </Button>
                        </>
                    ) : (
                        <p className="text-muted text-center mb-0">
                            {allDishes.length === 0
                                ? 'Сначала создайте блюда'
                                : 'Все блюда уже добавлены в это меню'}
                        </p>
                    )}
                </Card.Body>
            </Card>
        </>
    );
}

export default MenuDetails;