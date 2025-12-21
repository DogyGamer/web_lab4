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
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public String register(AuthRequest request) {
        // Проверка на уникальность
        if (userRepository.findByUsername(request.username()).isPresent()) {
            throw new RuntimeException("Пользователь с таким логином уже существует");
        }

        var user = User.builder()
                .username(request.username())
                .password(passwordEncoder.encode(request.password()))
                .build();

        userRepository.save(user);
        return "Успешная регистрация";
    }

    public String authenticate(AuthRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.username(), request.password())
        );
        var user = userRepository.findByUsername(request.username()).orElseThrow();
        var token = jwtService.generateToken(user);
        return token;
    }
}