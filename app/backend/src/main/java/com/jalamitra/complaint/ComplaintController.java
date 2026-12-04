package com.jalamitra.complaint;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin(originPatterns = {"http://localhost:*", "http://127.0.0.1:*"})
public class ComplaintController {
    private final ComplaintService service;

    public ComplaintController(ComplaintService service) {
        this.service = service;
    }

    @PostMapping
    public Complaint create(@Valid @RequestBody ComplaintRequest request) {
        return service.create(request);
    }

    @GetMapping
    public List<Complaint> list() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Complaint get(@PathVariable Long id) {
        return service.findById(id);
    }

    @PatchMapping("/{id}/status")
    public Complaint updateStatus(@PathVariable Long id, @RequestParam ComplaintStatus status) {
        return service.updateStatus(id, status);
    }
}
