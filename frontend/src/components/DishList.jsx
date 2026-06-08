import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import {
    Card, Button, Row, Col, Badge,
    Modal, Form, Alert, Spinner
} from 'react-bootstrap';
import { dishService } from '../services/api';

function DishList() {
    const [dishes, setDishes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Состояния для модального окна добавления
    const [showModal, setShowModal] = useState(false);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        type: 'CLASSIC'
    });

    // Загрузка списка блюд
    useEffect(() => {
        fetchDishes();
    }, []);

    const fetchDishes = async () => {
        try {
            setLoading(true);
            const data = await dishService.getAllDishes();
            setDishes(data.data);
            setError('');
        } catch (err) {
            console.error('Error fetching dishes:', err);
            setError('Ошибка при загрузке блюд');
        } finally {
            setLoading(false);
        }
    };

    // Обработчики формы
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setError('');
    };

    const handleShowModal = () => {
        setFormData({
            name: '',
            price: '',
            type: 'CLASSIC'
        });
        setError('');
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setError('');
        setFormData({
            name: '',
            price: '',
            type: 'CLASSIC'
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Валидация
        if (!formData.name.trim()) {
            setError('Название блюда не может быть пустым');
            return;
        }

        if (!formData.price || formData.price <= 0) {
            setError('Цена должна быть больше 0');
            return;
        }

        setSaving(true);
        setError('');

        try {
            const dishData = {
                ...formData,
                price: parseFloat(formData.price)
            };

            const response = await dishService.createDish(dishData);
            setDishes([...dishes, response.data]);
            handleCloseModal();
        } catch (err) {
            console.error('Error creating dish:', err);
            setError(err.response?.data?.message || 'Ошибка при создании блюда');
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteDish = async (id) => {
        if (!window.confirm('Вы уверены, что хотите удалить это блюдо?')) {
            return;
        }

        try {
            await dishService.deleteDish(id);
            setDishes(dishes.filter(dish => dish.id !== id));
        } catch (err) {
            console.error('Error deleting dish:', err);
            setError('Ошибка при удалении блюда');
        }
    };

    // Получение цвета для типа блюда
    const getTypeVariant = (type) => {
        const variants = {
            CLASSIC: 'primary',
            ITALIAN: 'success',
            FRENCH: 'warning'
        };
        return variants[type] || 'secondary';
    };

    // Получение названия типа на русском
    const getTypeLabel = (type) => {
        const labels = {
            CLASSIC: 'Классическая',
            ITALIAN: 'Итальянская',
            FRENCH: 'Французская'
        };
        return labels[type] || type;
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3">Загрузка блюд...</p>
            </div>
        );
    }

    return (
        <>
            {/* Заголовок с кнопкой добавления */}
            <div className="d-flex justify-content-between align-items-center mb-4 px-3">
                <h2 className="h4 mb-0">Список блюд</h2>
                <Button
                    variant="success"
                    onClick={handleShowModal}
                    className="d-flex align-items-center gap-2"
                >
                    <span>+</span> Добавить блюдо
                </Button>
            </div>

            {/* Сообщение об ошибке */}
            {error && (
                <Alert variant="danger" className="mx-3 mb-4">
                    {error}
                </Alert>
            )}

            {/* Сетка с блюдами */}
            {dishes.length > 0 ? (
                <Row xs={1} md={2} lg={3} className="g-4 px-3">
                    {dishes.map((dish) => (
                        <Col key={dish.id}>
                            <Card className="h-100 shadow-sm border-0 bg-medium-gray">
                                <Card.Body>
                                    <Card.Title className="fw-bold mb-3">
                                        {dish.name}
                                    </Card.Title>

                                    <div className="mb-3">
                                        <Badge
                                            bg={getTypeVariant(dish.type)}
                                            className="me-2 p-2"
                                        >
                                            {getTypeLabel(dish.type)}
                                        </Badge>
                                        <span className="h5 text-primary">
                                            {dish.price} ₽
                                        </span>
                                    </div>
                                </Card.Body>
                                <Card.Footer className="bg-medium-gray border-0 d-flex justify-content-end p-3">
                                    <Button
                                        variant="outline-danger"
                                        size="sm"
                                        onClick={() => handleDeleteDish(dish.id)}
                                        title="Удалить блюдо"
                                    >
                                        ×
                                    </Button>
                                </Card.Footer>
                            </Card>
                        </Col>
                    ))}
                </Row>
            ) : (
                <Alert variant="info" className="mx-3">
                    Блюда не найдены. Создайте новое блюдо!
                </Alert>
            )}

            {/* Модальное окно добавления блюда */}
            <Modal show={showModal} onHide={handleCloseModal} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Добавить новое блюдо</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body>
                        {error && <Alert variant="danger">{error}</Alert>}

                        <Form.Group className="mb-3">
                            <Form.Label>Название блюда</Form.Label>
                            <Form.Control
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                placeholder="Введите название блюда"
                                disabled={saving}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Цена (₽)</Form.Label>
                            <Form.Control
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleInputChange}
                                placeholder="Введите цену"
                                min="0.01"
                                step="0.01"
                                disabled={saving}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Тип блюда</Form.Label>
                            <Form.Select
                                name="type"
                                value={formData.type}
                                onChange={handleInputChange}
                                disabled={saving}
                                required
                            >
                                <option value="CLASSIC">Классическая</option>
                                <option value="ITALIAN">Итальянская</option>
                                <option value="FRENCH">Французская</option>
                            </Form.Select>
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleCloseModal} disabled={saving}>
                            Отмена
                        </Button>
                        <Button variant="primary" type="submit" disabled={saving}>
                            {saving ? 'Сохранение...' : 'Добавить'}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </>
    );
}

DishList.propTypes = {
    // Компонент не принимает пропсы, все данные загружает сам
};

export default DishList;