package com.assignment.dataentry.service.impl;

import java.util.ArrayList;
import java.util.List;
import jakarta.persistence.criteria.Predicate;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.assignment.dataentry.entity.Company;
import com.assignment.dataentry.exception.ResourceNotFoundException;
import com.assignment.dataentry.repository.CompanyRepository;
import com.assignment.dataentry.service.CompanyService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class CompanyServiceImpl implements CompanyService {

    private final CompanyRepository companyRepository;

    // Create
    @Override
    public Company createCompany(Company company) {
        log.info("Creating company: {} | registrationNumber={}", company.getCompanyName(), company.getRegistrationNumber());
        try {
            Company savedCompany = companyRepository.save(company);
            log.info("Company created successfully | id={} | companyName={}", savedCompany.getId(), savedCompany.getCompanyName());
            return savedCompany;
        } catch (Exception e) {
            log.error("Error creating company | companyName={} | registrationNumber={}", 
                    company.getCompanyName(), company.getRegistrationNumber(), e);
            throw e;
        }
    }

    @Override
    public Page<Company> getCompanies(String search, Pageable pageable) {

        log.info("Fetching companies | search={} | page={} | size={}",
                search, pageable.getPageNumber(), pageable.getPageSize());

        try {
            Specification<Company> spec = buildCompanySearchSpec(search);

            Page<Company> companies = companyRepository.findAll(spec, pageable);

            log.info("Companies fetched successfully | totalElements={} | totalPages={} | currentPage={}",
                    companies.getTotalElements(), companies.getTotalPages(), companies.getNumber());

            return companies;
        } catch (Exception e) {
            log.error("Error fetching companies | search={} | page={} | size={}",
                    search, pageable.getPageNumber(), pageable.getPageSize(), e);
            throw e;
        }
    }

    private Specification<Company> buildCompanySearchSpec(String search) {

        return (root, query, cb) -> {

            if (search == null || search.isBlank()) {
                return cb.conjunction();
            }

            String like = "%" + search.toLowerCase() + "%";
            List<Predicate> predicates = new ArrayList<>();

            predicates.add(cb.like(cb.lower(root.get("companyName")), like));
            predicates.add(cb.like(cb.lower(root.get("city")), like));
            predicates.add(cb.like(cb.lower(root.get("state")), like));
            predicates.add(cb.like(cb.lower(root.get("registrationNumber")), like));
            predicates.add(cb.like(root.get("primaryContactMobile"), like));

            // ✅ CORRECT
            return cb.or(predicates.toArray(new Predicate[0]));
        };
    }


    // Get by ID
    @Override
    public Company getCompanyById(Long id) {
        log.debug("Fetching company by id | id={}", id);
        try {
            return companyRepository.findById(id)
                    .orElseThrow(() -> {
                        log.warn("Company not found with id {}", id);
                        return new ResourceNotFoundException("Company not found with id " + id);
                    });
        } catch (ResourceNotFoundException e) {
            log.warn("Company not found | id={}", id);
            throw e;
        } catch (Exception e) {
            log.error("Error fetching company by id | id={}", id, e);
            throw e;
        }
    }


    // Update
    @Override
    public Company updateCompany(Long id, Company updatedCompany) {
        log.info("Updating company | id={} | companyName={}", id, updatedCompany.getCompanyName());

        try {
            Company existing = getCompanyById(id);
            log.debug("Company found for update | id={} | existingCompanyName={}", id, existing.getCompanyName());

            existing.setCompanyName(updatedCompany.getCompanyName());
            existing.setEstablishedOn(updatedCompany.getEstablishedOn());
            existing.setRegistrationNumber(updatedCompany.getRegistrationNumber());
            existing.setWebsite(updatedCompany.getWebsite());
            existing.setAddress1(updatedCompany.getAddress1());
            existing.setAddress2(updatedCompany.getAddress2());
            existing.setCity(updatedCompany.getCity());
            existing.setState(updatedCompany.getState());
            existing.setZipCode(updatedCompany.getZipCode());
            existing.setPrimaryContactFirstName(updatedCompany.getPrimaryContactFirstName());
            existing.setPrimaryContactLastName(updatedCompany.getPrimaryContactLastName());
            existing.setPrimaryContactEmail(updatedCompany.getPrimaryContactEmail());
            existing.setPrimaryContactMobile(updatedCompany.getPrimaryContactMobile());

            Company savedCompany = companyRepository.save(existing);
            log.info("Company updated successfully | id={} | companyName={}", savedCompany.getId(), savedCompany.getCompanyName());

            return savedCompany;
        } catch (Exception e) {
            log.error("Error updating company | id={} | companyName={}", id, updatedCompany.getCompanyName(), e);
            throw e;
        }
    }

    // Delete
    @Override
    public void deleteCompany(Long id) {
        log.info("Deleting company | id={}", id);

        try {
            Company existing = getCompanyById(id);
            log.debug("Company found for deletion | id={} | companyName={}", id, existing.getCompanyName());

            companyRepository.delete(existing);
            log.info("Company deleted successfully | id={} | companyName={}", id, existing.getCompanyName());
        } catch (Exception e) {
            log.error("Error deleting company | id={}", id, e);
            throw e;
        }
    }
}
