import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import {
    Card, Button, Row, Col, Badge,
    Modal, Form, Alert
} from 'react-bootstrap';
import { menuService } from '../services/api';

function MenuList({ menus, onDelete, onMenuAdded }) {
    const navigate = useNavigate();

    // Состояния для модального окна
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        timeFrom: '09:00',
        timeTo: '22:00'
    });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const formatTime = (time) => {
        if (!time) return '';
        return time.substring(0, 5);
    };

    // Обработчик изменения полей формы
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Очищаем ошибку при изменении
        setError('');
    };

    // Открыть модальное окно
    const handleShowModal = () => {
        setFormData({
            name: '',
            timeFrom: '09:00',
            timeTo: '22:00'
        });
        setError('');
        setShowModal(true);
    };

    // Закрыть модальное окно
    const handleCloseModal = () => {
        setShowModal(false);
        setError('');
        setFormData({
            name: '',
            timeFrom: '09:00',
            timeTo: '22:00'
        });
    };

    // Отправка формы
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Валидация
        if (!formData.name.trim()) {
            setError('Название меню не может быть пустым');
            return;
        }

        if (formData.timeFrom >= formData.timeTo) {
            setError('Время начала должно быть меньше времени окончания');
            return;
        }

        setSaving(true);
        setError('');

        try {
            // Преобразуем время в формат с секундами для бэкенда
            const menuData = {
                ...formData,
                timeFrom: formData.timeFrom + ':00',
                timeTo: formData.timeTo + ':00'
            };

            const response = await menuService.createMenu(menuData);

            // Вызываем callback для обновления списка
            if (onMenuAdded) {
                onMenuAdded(response.data);
            }

            handleCloseModal();
        } catch (err) {
            console.error('Error creating menu:', err);
            setError(err.response?.data?.message || 'Ошибка при создании меню');
        } finally {
            setSaving(false);
        }
    };

    return (
        <>
            {/* Заголовок с кнопкой добавления */}
            <div className="d-flex justify-content-between align-items-center mb-4 px-3">
                <h2 className="h4 mb-0">Список меню</h2>
                <Button
                    variant="success"
                    onClick={handleShowModal}
                    className="d-flex align-items-center gap-2"
                >
                    <span>+</span> Добавить меню
                </Button>
            </div>

            {/* Сетка с меню */}
            <Row xs={1} md={2} lg={3} className="g-4 px-3">
                {menus.map((menu) => (
                    <Col key={menu.id}>
                        <Card className="h-100 shadow-sm border-0 bg-medium-gray">
                            <Card.Body>
                                <Card.Title className="text-primary fw-bold">
                                    {menu.name}
                                </Card.Title>
                                <Card.Text className="text-muted mb-3">
                                    ⏰ {formatTime(menu.timeFrom)} - {formatTime(menu.timeTo)}
                                </Card.Text>

                                <div className="mb-3">
                                    {menu.dishes && menu.dishes.length > 0 ? (
                                        <>
                                            <Badge bg="info" className="mb-2">
                                                Блюд: {menu.dishes.length}
                                            </Badge>
                                            <div className="d-flex flex-wrap gap-1">
                                                {menu.dishes.slice(0, 3).map((dish) => (
                                                    <Badge key={dish.id} bg="secondary" className="p-2">
                                                        {dish.name}
                                                    </Badge>
                                                ))}
                                                {menu.dishes.length > 3 && (
                                                    <Badge bg="dark">+{menu.dishes.length - 3}</Badge>
                                                )}
                                            </div>
                                        </>
                                    ) : (
                                        <Badge bg="warning" text="dark">Нет блюд</Badge>
                                    )}
                                </div>
                            </Card.Body>
                            <Card.Footer className="bg-medium-gray border-0 d-flex gap-2 p-3">
                                <Button
                                    variant="primary"
                                    className="flex-grow-1"
                                    onClick={() => navigate(`/menus/${menu.id}`)}
                                >
                                    Подробнее
                                </Button>
                                <Button
                                    variant="outline-danger"
                                    onClick={() => onDelete(menu.id)}
                                    title="Удалить меню"
                                >
                                    ×
                                </Button>
                            </Card.Footer>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Модальное окно добавления меню */}
            <Modal show={showModal} onHide={handleCloseModal} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Создать новое меню</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body>
                        {error && <Alert variant="danger">{error}</Alert>}

                        <Form.Group className="mb-3">
                            <Form.Label>Название меню</Form.Label>
                            <Form.Control
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                placeholder="Введите название меню"
                                disabled={saving}
                                required
                            />
                        </Form.Group>

                        <Row>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Время начала</Form.Label>
                                    <Form.Control
                                        type="time"
                                        name="timeFrom"
                                        value={formData.timeFrom}
                                        onChange={handleInputChange}
                                        disabled={saving}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Время окончания</Form.Label>
                                    <Form.Control
                                        type="time"
                                        name="timeTo"
                                        value={formData.timeTo}
                                        onChange={handleInputChange}
                                        disabled={saving}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                        </Row>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleCloseModal} disabled={saving}>
                            Отмена
                        </Button>
                        <Button variant="primary" type="submit" disabled={saving}>
                            {saving ? 'Сохранение...' : 'Создать'}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </>
    );
}

// PropTypes для валидации пропсов
MenuList.propTypes = {
    menus: PropTypes.array.isRequired,
    onDelete: PropTypes.func.isRequired,
    onMenuAdded: PropTypes.func
};

// Значения по умолчанию
MenuList.defaultProps = {
    onMenuAdded: () => {}
};

export default MenuList;