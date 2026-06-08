package ru.tsarev.myrestaurant.service;

import jakarta.transaction.Transactional;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import ru.tsarev.myrestaurant.dto.CreateMenuRequest;
import ru.tsarev.myrestaurant.entity.Dish;
import ru.tsarev.myrestaurant.entity.DishType;
import ru.tsarev.myrestaurant.entity.Menu;
import ru.tsarev.myrestaurant.mapper.MenuMapper;
import ru.tsarev.myrestaurant.repository.DishRepository;

import java.math.BigDecimal;
import java.time.LocalTime;

import static org.assertj.core.api.Assertions.assertThat;


@SpringBootTest
@Transactional
class MenuServiceTest {

    @Autowired
    private MenuService menuService;

    @Autowired
    private DishRepository dishRepository;

    @Autowired
    private MenuMapper menuMapper;

    @Test
    void shouldCreateMenu() {
        CreateMenuRequest request = new CreateMenuRequest();
        request.setName("Обеды");
        request.setTimeFrom(LocalTime.of(12, 0));
        request.setTimeTo(LocalTime.of(16, 0));

        Menu menu = menuService.createMenu(menuMapper.toMenu(request));

        assertThat(menu.getId()).isNotNull();
        assertThat(menu.getName()).isEqualTo("Обеды");
    }

    @Test
    void shouldAddDishToMenu() {
        Dish dish = new Dish();
        dish.setName("Суп");
        dish.setPrice(new BigDecimal("300"));
        dish.setType(DishType.CLASSIC);
        dish = dishRepository.save(dish);

        CreateMenuRequest request = new CreateMenuRequest();
        request.setName("Бизнес-ланч");
        request.setTimeFrom(LocalTime.of(12, 0));
        request.setTimeTo(LocalTime.of(15, 0));

        Menu menu = menuService.createMenu(menuMapper.toMenu(request));

        menuService.addDishToMenu(menu.getId(), dish.getId());

        Menu updated = menuService.getMenuById(menu.getId());

        assertThat(updated.getDishes())
                .extracting(Dish::getName)
                .contains("Суп");
    }
}

