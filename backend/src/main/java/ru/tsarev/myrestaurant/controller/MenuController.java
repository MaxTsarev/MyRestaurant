package ru.tsarev.myrestaurant.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import ru.tsarev.myrestaurant.dto.CreateMenuRequest;
import ru.tsarev.myrestaurant.dto.MenuDto;
import ru.tsarev.myrestaurant.entity.Dish;
import ru.tsarev.myrestaurant.entity.Menu;
import ru.tsarev.myrestaurant.mapper.MenuMapper;
import ru.tsarev.myrestaurant.service.MenuService;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/menus")
@RequiredArgsConstructor
@Slf4j
public class MenuController {

    private final MenuService menuService;
    private final MenuMapper menuMapper;

    @GetMapping
    public List<MenuDto> getAllMenus() {
        log.info("GET /api/menus");
        return menuService.getAllMenus()
                .stream()
                .map(menuMapper::toMenuDto)
                .toList();
    }

    @GetMapping("/{id}")
    public MenuDto getMenuById(@PathVariable Long id) {
        log.info("GET /api/menus/{}", id);
        return menuMapper.toMenuDto(menuService.getMenuById(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MenuDto createMenu(
            @Valid @RequestBody CreateMenuRequest request
    ) {
        log.info("POST /api/menus");
        return menuMapper.toMenuDto(menuService.createMenu(menuMapper.toMenu(request)));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteMenu(@PathVariable Long id) {
        log.info("DELETE /api/menus/{}", id);
        menuService.deleteMenu(id);
    }

    @PostMapping("/{menuId}/dishes/{dishId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void addDishToMenu(@PathVariable Long menuId, @PathVariable Long dishId) {
        log.info("POST /api/menus/{}/dishes/{}", menuId, dishId);
        menuService.addDishToMenu(menuId, dishId);
    }

    @DeleteMapping("/{menuId}/dishes/{dishId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeDishFromMenu(@PathVariable Long menuId,
                                   @PathVariable Long dishId) {
        log.info("DELETE /api/menus/{}/dishes/{}", menuId, dishId);
        menuService.removeDishFromMenu(menuId, dishId);
    }
}

