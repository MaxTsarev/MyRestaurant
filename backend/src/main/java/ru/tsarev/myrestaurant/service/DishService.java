package ru.tsarev.myrestaurant.service;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import ru.tsarev.myrestaurant.entity.Dish;
import ru.tsarev.myrestaurant.repository.DishRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class DishService {

    private final DishRepository dishRepository;

    public List<Dish> getAllDishes() {
        log.info("Getting all dishes!");
        return dishRepository.findAll();
    }

    public Dish createDish(Dish dish) {
        log.info("Creating dish {}", dish.getName());
        return dishRepository.save(dish);
    }

    public void deleteDish(Long id) {
        log.info("Deleting dish with id {}", id);
        dishRepository.deleteById(id);
    }
}
