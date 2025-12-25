package dogy.web_lab4.services;

import dogy.web_lab4.dto.AuthRequest;
import dogy.web_lab4.entities.User;
import dogy.web_lab4.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;

    public String register(AuthRequest request) {
        // Проверка на уникальность
        if (userRepository.findByUsername(request.username()).isPresent()) {
            throw new IllegalStateException("Пользователь с таким логином уже существует");
        }
        var user = User.builder()
                .username(request.username())
                .password(passwordEncoder.encode(request.password()))
                .build();

        userRepository.save(user);
        return "Успешная регистрация";
    }
}