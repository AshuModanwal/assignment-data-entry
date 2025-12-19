package com.assignment.dataentry.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "companies")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Company {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String companyName;

    private LocalDate establishedOn;

    @Column(unique = true)
    private String registrationNumber;

    private String website;

    private String address1;
    private String address2;
    private String city;
    private String state;
    private String zipCode;

    private String primaryContactFirstName;
    private String primaryContactLastName;
    private String primaryContactEmail;
    private String primaryContactMobile;
}
