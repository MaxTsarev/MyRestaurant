package ru.tsarev.myrestaurant.dto;

import lombok.Getter;
import lombok.Setter;
import ru.tsarev.myrestaurant.entity.DishType;

import java.math.BigDecimal;

@Getter
@Setter
public class DishDto {

    private Long id;
    private String name;
    private BigDecimal price;
    private DishType type;
}
