package com.jalamitra.complaint;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
public class ComplaintService {
    private final ComplaintRepository repository;

    public ComplaintService(ComplaintRepository repository) {
        this.repository = repository;
    }

    public Complaint create(ComplaintRequest request) {
        Complaint c = new Complaint();
        c.setCitizenName(request.citizenName().trim());
        c.setPhone(request.phone().trim());
        c.setCity(request.city().trim());
        c.setAddress(request.address().trim());
        c.setDescription(request.description().trim());
        c.setStatus(ComplaintStatus.OPEN);
        return repository.save(c);
    }

    public List<Complaint> findAll() {
        return repository.findAll();
    }

    public Complaint findById(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Complaint not found"));
    }

    public Complaint updateStatus(Long id, ComplaintStatus status) {
        Complaint c = findById(id);
        c.setStatus(status);
        return repository.save(c);
    }
}
