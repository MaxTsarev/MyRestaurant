package ru.tsarev.myrestaurant.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.tsarev.myrestaurant.entity.Menu;

public interface MenuRepository extends JpaRepository<Menu, Long> {
}
