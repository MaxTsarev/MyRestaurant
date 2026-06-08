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
    CONSTRAINT pk_menu_dish PRIMARY KEY (menu_id, dish_id),
    CONSTRAINT fk_menu_dish_menu
        FOREIGN KEY (menu_id) REFERENCES menu(id),
    CONSTRAINT fk_menu_dish_dish
        FOREIGN KEY (dish_id) REFERENCES dish(id)
);

