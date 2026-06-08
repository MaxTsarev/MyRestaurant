package ru.tsarev.myrestaurant.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalTime;
import java.util.List;

@Getter
@Setter
public class MenuDto {

    private Long id;
    private String name;
    private LocalTime timeFrom;
    private LocalTime timeTo;
    private List<DishDto> dishes;

}
