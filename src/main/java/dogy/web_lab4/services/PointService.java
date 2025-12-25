package dogy.web_lab4.services;

import dogy.web_lab4.dto.PointRequest;
import dogy.web_lab4.dto.PointResponseDTO;
import dogy.web_lab4.entities.PointResult;
import dogy.web_lab4.entities.User;
import dogy.web_lab4.repositories.PointResultRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PointService {
    private final PointResultRepository repository;
    private final DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    private double round(double value) {
        return Math.round(value * 10000.0) / 10000.0;
    }

    @Transactional
    public List<PointResponseDTO> checkPoint(PointRequest req, User user) {
        double x = round(req.x());
        double y = round(req.y());
        double r = round(req.r());

        long startTime = System.nanoTime();
        boolean isHit = checkArea(x, y, r); // Проверяем уже округленные
        long executionTime = (System.nanoTime() - startTime) / 1000;

        PointResult result = PointResult.builder()
                .x(x)
                .y(y)
                .r(r)
                .hit(isHit)
                .timestamp(LocalDateTime.now())
                .executionTime(executionTime)
                .user(user)
                .build();

        repository.save(result);
        return getUserHistory(user);
    }

    public List<PointResponseDTO> getUserHistory(User user) {
        return repository.findAllByUserOrderByTimestampDesc(user)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private PointResponseDTO convertToDTO(PointResult res) {
        return new PointResponseDTO(
                res.getX(),
                res.getY(),
                res.getR(),
                res.isHit(),
                res.getTimestamp().format(formatter),
                res.getExecutionTime()
        );
    }

    private boolean checkArea(double x, double y, double r) {

        // Проверка квадрата (4-ая четверть): от (0, 0) до (R, -R)
        if (x >= 0 && x <= r && y >= 0 && y <=r/2) {
            return true;
        }

        // Проверка треугольника (2-ая четверть): вершины (0, 0), (-R, 0), (0, R)
        if (x <= 0 && y <= 0) {
            if (y >= (-2*x - r)) {
                return true;
            }
        }

        // Проверка круга (3-я четверть)
        if (x <= 0 && y >= 0 && (x * x + y * y) <= (r / 2) * (r / 2)) {
            return true;
        }

        return false;
    }

    @Transactional
    public void clearHistory(User user) {
        repository.deleteHistoryByUser(user);
    }
}