package ru.tsarev.myrestaurant.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.tsarev.myrestaurant.entity.Dish;

public interface DishRepository extends JpaRepository<Dish, Long> {
}
