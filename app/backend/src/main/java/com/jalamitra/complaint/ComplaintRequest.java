package com.jalamitra.complaint;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ComplaintRequest(
    @NotBlank @Size(max = 100) String citizenName,
    @NotBlank @Pattern(regexp = "^[0-9+() -]{7,20}$") String phone,
    @NotBlank @Size(max = 60) String city,
    @NotBlank @Size(max = 250) String address,
    @NotBlank @Size(min = 10, max = 1500) String description
) {}
