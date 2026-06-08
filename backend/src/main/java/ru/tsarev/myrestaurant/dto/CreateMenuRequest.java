package ru.tsarev.myrestaurant.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalTime;

@Getter
@Setter
public class CreateMenuRequest {

    @NotBlank(message = "Menu name must not be blank!")
    private String name;

    @NotNull(message = "TimeFrom must be provided!")
    private LocalTime timeFrom;

    @NotNull(message = "TimeTo must be provided!")
    private LocalTime timeTo;

}
