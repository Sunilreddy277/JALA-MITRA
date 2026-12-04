package com.jalamitra.water;

import org.springframework.web.bind.annotation.*;
import java.time.Instant;
import java.util.List;

@RestController
@RequestMapping("/api/water")
@CrossOrigin(originPatterns = {"http://localhost:*", "http://127.0.0.1:*"})
public class WaterController {
    public record Reading(String city, String source, int levelPercent,
                          String condition, Instant recordedAt, boolean simulated) {}

    @GetMapping("/readings")
    public List<Reading> readings() {
        Instant now = Instant.now();
        return List.of(
            new Reading("Bengaluru", "Demo community tank", 68, "NORMAL", now, true),
            new Reading("Hyderabad", "Demo community tank", 34, "LOW", now, true),
            new Reading("Bengaluru", "Demo overhead tank", 91, "HIGH", now, true)
        );
    }
}
