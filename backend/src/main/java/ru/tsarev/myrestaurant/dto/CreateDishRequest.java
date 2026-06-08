package ru.tsarev.myrestaurant.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Getter;
import lombok.Setter;
import ru.tsarev.myrestaurant.entity.DishType;

import java.math.BigDecimal;

@Getter
@Setter
public class CreateDishRequest {

    @NotBlank(message = "Dish name must not be blank!")
    private String name;

    @NotNull(message = "Price must be provided!")
    @Positive(message = "Price must be greater than zero!")
    private BigDecimal price;

    @NotNull(message = "Dish type must be provided!")
    private DishType type;

}
