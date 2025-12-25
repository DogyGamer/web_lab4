package dogy.web_lab4.controllers;

import dogy.web_lab4.dto.FormPointRequest;
import dogy.web_lab4.dto.PointRequest;
import dogy.web_lab4.dto.PointResponseDTO;
import dogy.web_lab4.entities.User;
import dogy.web_lab4.services.PointService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/points")
@RequiredArgsConstructor
public class PointController {

    private final PointService pointService;

    @PostMapping("/check-form")
    public List<PointResponseDTO> checkForm(@Valid @RequestBody FormPointRequest request,
                                            @AuthenticationPrincipal User user) {
        PointRequest commonReq = new PointRequest(request.x(), request.y(), request.r());
        return pointService.checkPoint(commonReq, user);
    }

    @PostMapping("/check-graph")
    public List<PointResponseDTO> checkGraph(@RequestBody PointRequest request,
                                             @AuthenticationPrincipal User user) {
        return pointService.checkPoint(request, user);
    }

    @GetMapping("/history")
    public List<PointResponseDTO> getHistory(@AuthenticationPrincipal User user) {
        return pointService.getUserHistory(user);
    }

    @DeleteMapping("/clear")
    public void clear(@AuthenticationPrincipal User user) {
        pointService.clearHistory(user);
    }
}