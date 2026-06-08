package ru.tsarev.myrestaurant.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;
import ru.tsarev.myrestaurant.dto.CreateDishRequest;
import ru.tsarev.myrestaurant.dto.DishDto;
import ru.tsarev.myrestaurant.entity.Dish;
import ru.tsarev.myrestaurant.entity.DishType;
import ru.tsarev.myrestaurant.mapper.DishMapper;
import ru.tsarev.myrestaurant.service.DishService;

import java.math.BigDecimal;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import org.springframework.http.MediaType;


@WebMvcTest(DishController.class)
class DishControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private DishService dishService;

    @MockBean
    private DishMapper dishMapper;

    @Test
    void shouldCreateDish() throws Exception {
        CreateDishRequest request = new CreateDishRequest();
        request.setName("Пицца");
        request.setPrice(new BigDecimal("600"));
        request.setType(DishType.ITALIAN);

        Dish dish = new Dish();
        dish.setId(1L);
        dish.setName("Пицца");

        DishDto dto = new DishDto();
        dto.setId(1L);
        dto.setName("Пицца");

        when(dishService.createDish(any())).thenReturn(dish);
        when(dishMapper.toDishDto(dish)).thenReturn(dto);

        mockMvc.perform(post("/api/dishes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                            {
                              "name": "Пицца",
                              "price": 600,
                              "type": "ITALIAN"
                            }
                        """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Пицца"));
    }
}

