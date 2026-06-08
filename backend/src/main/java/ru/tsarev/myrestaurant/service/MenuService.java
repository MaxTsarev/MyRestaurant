package ru.tsarev.myrestaurant.service;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import ru.tsarev.myrestaurant.entity.Dish;
import ru.tsarev.myrestaurant.entity.Menu;
import ru.tsarev.myrestaurant.exception.NotFoundException;
import ru.tsarev.myrestaurant.repository.DishRepository;
import ru.tsarev.myrestaurant.repository.MenuRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class MenuService {

    private final MenuRepository menuRepository;
    private final DishRepository dishRepository;

    public List<Menu> getAllMenus() {
        log.info("Getting all menus.");
        return menuRepository.findAll();
    }

    public Menu getMenuById(Long id) {
        log.info("Getting menu with id {}", id);
        return menuRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Menu not found!"));
    }

    public Menu createMenu(Menu menu) {
        log.info("Creating menu with name {}", menu.getName());
        return menuRepository.save(menu);
    }

    public void deleteMenu(Long id) {
        log.info("Deleting menu with id {}", id);
        menuRepository.deleteById(id);
    }

    @Transactional
    public void addDishToMenu(Long menuId, Long dishId) {
        log.info("=== ADDING DISH {} TO MENU {} ===", dishId, menuId);

        // Получаем свежие данные из базы
        Menu menu = menuRepository.findById(menuId)
                .orElseThrow(() -> new NotFoundException("Menu not found!"));
        Dish dish = dishRepository.findById(dishId)
                .orElseThrow(() -> new NotFoundException("Dish not found!"));

        // Добавляем блюдо в меню
        menu.getDishes().add(dish);

        // Обновляем обратную связь
        dish.getMenus().add(menu);

        // Сохраняем изменения
        menuRepository.saveAndFlush(menu);
        dishRepository.saveAndFlush(dish);
    }

    @Transactional
    public void removeDishFromMenu(Long menuId, Long dishId) {
        log.info("=== REMOVING DISH {} FROM MENU {} ===", dishId, menuId);

        Menu menu = menuRepository.findById(menuId)
                .orElseThrow(() -> new NotFoundException("Menu not found"));

        Dish dish = menu.getDishes().stream()
                .filter(myDish -> myDish.getId().equals(dishId))
                .findFirst()
                .orElseThrow(() -> new NotFoundException("Dish not found"));


        menu.getDishes().remove(dish);
        dish.getMenus().remove(menu);

        menuRepository.save(menu);
        dishRepository.save(dish);
    }
}
