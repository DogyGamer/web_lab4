package dogy.web_lab4.dto;

import java.time.LocalDateTime;

public record PointResponseDTO(
        double x,
        double y,
        double r,
        boolean hit,
        String timestamp,
        long executionTime
) {}