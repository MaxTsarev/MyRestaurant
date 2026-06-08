package ru.tsarev.myrestaurant.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import ru.tsarev.myrestaurant.dto.CreateMenuRequest;
import ru.tsarev.myrestaurant.dto.MenuDto;
import ru.tsarev.myrestaurant.entity.Menu;

@Mapper(componentModel = "spring", uses = DishMapper.class)
public interface MenuMapper {

    @Mapping(target = "dishes", source = "dishes")
    MenuDto toMenuDto(Menu menu);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "dishes", ignore = true)
    Menu toMenu(CreateMenuRequest menuRequest);
}
