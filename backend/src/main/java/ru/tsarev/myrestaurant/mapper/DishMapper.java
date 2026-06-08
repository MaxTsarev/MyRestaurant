package ru.tsarev.myrestaurant.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import ru.tsarev.myrestaurant.dto.CreateDishRequest;
import ru.tsarev.myrestaurant.dto.DishDto;
import ru.tsarev.myrestaurant.entity.Dish;

@Mapper(componentModel = "spring")
public interface DishMapper {

    DishDto toDishDto(Dish dish);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "menus", ignore = true)
    Dish toDish(CreateDishRequest dishRequest);
}
