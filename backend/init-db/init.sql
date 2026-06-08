CREATE TABLE menu (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    time_from TIME NOT NULL,
    time_to TIME NOT NULL
);
CREATE TABLE dish (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    type VARCHAR(50) NOT NULL
);

CREATE TABLE menu_dish (
    menu_id BIGINT NOT NULL,
    dish_id BIGINT NOT NULL,
    PRIMARY KEY (menu_id, dish_id),
    FOREIGN KEY (menu_id) REFERENCES menu(id),
    FOREIGN KEY (dish_id) REFERENCES dish(id)
);

INSERT INTO menu (name, time_from, time_to)
VALUES
    ('Завтрак', '08:00', '10:00'),
    ('Обед', '12:00', '15:00'),
    ('Ужин', '18:00', '22:00');

INSERT INTO dish (name, price, type)
VALUES
    ('Чай', 100.00, 'CLASSIC'),
    ('Паста', 450.00, 'ITALIAN'),
    ('Круассан', 300.00, 'FRENCH');

INSERT INTO menu_dish (menu_id, dish_id)
VALUES
    (2, 2),
    (1, 3);