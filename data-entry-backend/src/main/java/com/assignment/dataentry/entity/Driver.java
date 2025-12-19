package com.assignment.dataentry.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "drivers")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Driver {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String firstName;

    @Column(nullable = false)
    private String lastName;

    private String email;
    private String mobile;

    private LocalDate dateOfBirth;

    @Column(unique = true)
    private String licenseNumber;

    private Integer experienceYears;

    private String address1;
    private String address2;
    private String city;
    private String state;
    private String zipCode;
}
