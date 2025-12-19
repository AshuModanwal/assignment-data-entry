package com.assignment.dataentry.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CompanyRequestDto {

    @NotBlank(message = "Company name is required")
    private String companyName;

    @PastOrPresent(message = "Established date cannot be in the future")
    private LocalDate establishedOn;

    @NotBlank(message = "Registration number is required")
    private String registrationNumber;

    @Pattern(
            regexp = "^(https?://)?[\\w.-]+\\.[a-zA-Z]{2,}.*$",
            message = "Invalid website URL"
    )
    private String website;

    @NotBlank(message = "Address1 is required")
    private String address1;

    private String address2;

    @NotBlank(message = "City is required")
    private String city;

    @NotBlank(message = "State is required")
    private String state;

    @Pattern(
            regexp = "^[0-9]{5,6}$",
            message = "Invalid zip code"
    )
    private String zipCode;

    @NotBlank(message = "Primary contact first name is required")
    private String primaryContactFirstName;

    @NotBlank(message = "Primary contact last name is required")
    private String primaryContactLastName;

    @Email(message = "Invalid primary contact email")
    private String primaryContactEmail;

    @Pattern(
            regexp = "^[0-9]{10}$",
            message = "Primary contact mobile must be 10 digits"
    )
    private String primaryContactMobile;
}
