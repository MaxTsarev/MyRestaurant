package ru.tsarev.myrestaurant.repository;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import ru.tsarev.myrestaurant.entity.Dish;
import ru.tsarev.myrestaurant.entity.DishType;
import ru.tsarev.myrestaurant.repository.DishRepository;

import java.math.BigDecimal;

import static org.assertj.core.api.AssertionsForClassTypes.assertThat;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
class DishRepositoryTest {

    @Autowired
    private DishRepository dishRepository;

    @Test
    void shouldSaveDish() {
        Dish dish = new Dish();
        dish.setName("Паста");
        dish.setPrice(new BigDecimal("450.00"));
        dish.setType(DishType.CLASSIC);

        Dish saved = dishRepository.save(dish);

        assertThat(saved.getId()).isNotNull();
    }
}
