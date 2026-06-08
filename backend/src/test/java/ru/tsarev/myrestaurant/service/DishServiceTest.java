package ru.tsarev.myrestaurant.service;

import jakarta.transaction.Transactional;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import ru.tsarev.myrestaurant.dto.CreateDishRequest;
import ru.tsarev.myrestaurant.entity.Dish;
import ru.tsarev.myrestaurant.entity.DishType;
import ru.tsarev.myrestaurant.mapper.DishMapper;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@Transactional
class DishServiceTest {

    @Autowired
    private DishService dishService;

    @Autowired
    private DishMapper dishMapper;

    @Test
    void shouldCreateDish() {
        CreateDishRequest request = new CreateDishRequest();
        request.setName("Стейк");
        request.setPrice(new BigDecimal("1200"));
        request.setType(DishType.CLASSIC);

        Dish dish = dishService.createDish(dishMapper.toDish(request));

        assertThat(dish.getId()).isNotNull();
        assertThat(dish.getName()).isEqualTo("Стейк");
    }
}

