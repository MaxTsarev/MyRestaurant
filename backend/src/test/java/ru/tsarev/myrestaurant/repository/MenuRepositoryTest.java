package ru.tsarev.myrestaurant.repository;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import ru.tsarev.myrestaurant.entity.Menu;

import java.time.LocalTime;
import java.util.Optional;

import static org.assertj.core.api.AssertionsForClassTypes.assertThat;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
public class MenuRepositoryTest {

    @Autowired
    private MenuRepository menuRepository;

    @Test
    public void shouldSaveAndFindMenu() {
        Menu menu = new Menu();
        menu.setName("Завтраки");
        menu.setTimeFrom(LocalTime.of(8, 0));
        menu.setTimeTo(LocalTime.of(12, 0));

        Menu saved = menuRepository.save(menu);

        Optional<Menu> found = menuRepository.findById(saved.getId());

        assertThat(found).isPresent();
        assertThat(found)
                .isPresent()
                .get()
                .extracting(Menu::getName)
                .isEqualTo("Завтраки");
    }
}