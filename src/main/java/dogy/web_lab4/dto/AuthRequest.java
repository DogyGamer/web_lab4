package dogy.web_lab4.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AuthRequest(
        @NotBlank(message = "Логин не может быть пустым")
        @Size(min = 4, message = "Логин должен быть от 4 символов")
        String username,

        @NotBlank(message = "Пароль не может быть пустым")
        @Size(min = 6, message = "Пароль должен быть от 5 символов")
        String password
) {}