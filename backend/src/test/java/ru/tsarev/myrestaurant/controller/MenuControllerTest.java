package ru.tsarev.myrestaurant.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;
import ru.tsarev.myrestaurant.dto.MenuDto;
import ru.tsarev.myrestaurant.entity.Menu;
import ru.tsarev.myrestaurant.mapper.MenuMapper;
import ru.tsarev.myrestaurant.service.MenuService;

import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;


@WebMvcTest(MenuController.class)
class MenuControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private MenuService menuService;

    @MockBean
    private MenuMapper menuMapper;

    @Test
    void shouldReturnMenus() throws Exception {
        Menu menu = new Menu();
        menu.setId(1L);
        menu.setName("Завтраки");

        MenuDto dto = new MenuDto();
        dto.setId(1L);
        dto.setName("Завтраки");

        when(menuService.getAllMenus()).thenReturn(List.of(menu));
        when(menuMapper.toMenuDto(menu)).thenReturn(dto);

        mockMvc.perform(get("/api/menus"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Завтраки"));
    }
}

