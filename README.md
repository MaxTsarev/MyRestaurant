[MYREADME.md](https://github.com/user-attachments/files/28749981/MYREADME.md)
# MyRestaurant

REST-приложение для управления ресторанным меню и блюдами.

## Возможности

### Работа с блюдами

- Просмотр списка блюд
- Создание нового блюда
- Удаление блюда

### Работа с меню

- Просмотр всех меню
- Просмотр меню по идентификатору
- Создание меню
- Удаление меню
- Добавление блюда в меню
- Удаление блюда из меню

---

## Технологический стек

### Backend

- Java 17
- Spring Boot 3.3
- Spring Web
- Spring Data JPA
- PostgreSQL
- Flyway
- MapStruct
- Lombok
- Bean Validation
- OpenAPI / Swagger

### Frontend

- React 19
- React Router
- React Bootstrap
- Axios
- Vite

### DevOps

- Docker
- Docker Compose

---

## Архитектура проекта

```text
MyRestaurant
│
├── backend
│   ├── controller
│   ├── service
│   ├── repository
│   ├── entity
│   ├── dto
│   ├── mapper
│   └── config
│
├── frontend
│   ├── src
│   ├── public
│   └── components
│
└── docker-compose.yml
```

## Модель данных

### Dish

| Поле | Тип |
|-------|------|
| id | Long |
| name | String |
| price | BigDecimal |
| type | DishType |

### Menu

| Поле | Тип |
|-------|-------|
| id | Long |
| name | String |
| timeFrom | LocalTime |
| timeTo | LocalTime |

Связь:

```text
Menu * <-> * Dish
```

Одно меню может содержать множество блюд, а одно блюдо может входить в несколько меню.

---

## API

### Получить список блюд

```http
GET /api/dishes
```

### Создать блюдо

```http
POST /api/dishes
```

### Удалить блюдо

```http
DELETE /api/dishes/{id}
```

### Получить все меню

```http
GET /api/menus
```

### Получить меню по ID

```http
GET /api/menus/{id}
```

### Создать меню

```http
POST /api/menus
```

### Удалить меню

```http
DELETE /api/menus/{id}
```

---

## Запуск через Docker

```bash
docker-compose up --build
```

