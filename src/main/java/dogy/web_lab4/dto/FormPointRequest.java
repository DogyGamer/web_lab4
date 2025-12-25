package dogy.web_lab4.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

public record FormPointRequest(
        @NotNull(message = "X обязателен")
        @DecimalMin("-3.0") @DecimalMax("3.0") Double x,

        @NotNull(message = "Y обязателен")
        @DecimalMin("-5.0") @DecimalMax("3.0") Double y,

        @NotNull(message = "R обязателен")
        @DecimalMin("1") @DecimalMax("3.0") Double r
) {}
