package dogy.web_lab4.dto;
import jakarta.validation.constraints.*;

public record PointRequest(
        @NotNull Double x,
        @NotNull Double y,
        @NotNull @DecimalMin("1") Double r
) {}
