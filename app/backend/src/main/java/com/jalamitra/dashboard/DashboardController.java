package com.jalamitra.dashboard;

import com.jalamitra.complaint.*;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(originPatterns = {"http://localhost:*", "http://127.0.0.1:*"})
public class DashboardController {
    private final ComplaintRepository repository;

    public DashboardController(ComplaintRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/summary")
    public Map<String, Long> summary() {
        return Map.of(
            "totalComplaints", repository.count(),
            "openComplaints", repository.countByStatus(ComplaintStatus.OPEN),
            "inProgressComplaints", repository.countByStatus(ComplaintStatus.IN_PROGRESS),
            "resolvedComplaints", repository.countByStatus(ComplaintStatus.RESOLVED)
        );
    }
}
