package ru.tsarev.myrestaurant.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import ru.tsarev.myrestaurant.dto.CreateDishRequest;
import ru.tsarev.myrestaurant.dto.DishDto;
import ru.tsarev.myrestaurant.mapper.DishMapper;
import ru.tsarev.myrestaurant.service.DishService;

import java.util.List;

@RestController
@RequestMapping("/api/dishes")
@RequiredArgsConstructor
@Slf4j
public class DishController {

    private final DishService dishService;
    private final DishMapper dishMapper;

    @GetMapping
    public List<DishDto> getAllDishes() {
        log.info("GET /api/dishes");
        return dishService.getAllDishes()
                .stream()
                .map(dishMapper::toDishDto)
                .toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public DishDto createDish(
            @Valid @RequestBody CreateDishRequest request
    ) {
        log.info("POST /api/dishes");
        return dishMapper.toDishDto(dishService.createDish(dishMapper.toDish(request)));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteDish(@PathVariable Long id) {
        log.info("DELETE /api/dishes/{}", id);
        dishService.deleteDish(id);
    }
}

