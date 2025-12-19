package com.assignment.dataentry.controller;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.assignment.dataentry.dto.ApiResponse;
import com.assignment.dataentry.dto.CompanyRequestDto;
import com.assignment.dataentry.entity.Company;
import com.assignment.dataentry.mapper.CompanyMapper;
import com.assignment.dataentry.service.CompanyService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestController
@RequestMapping("/api/companies")
@RequiredArgsConstructor
public class CompanyController {

    private final CompanyService companyService;

    // Create company
    @PostMapping
    public ResponseEntity<ApiResponse<Company>> createCompany(
            @Valid @RequestBody CompanyRequestDto requestDto) {

        log.info("POST /api/companies - Creating new company | companyName={}", requestDto.getCompanyName());

        try {
            Company company = CompanyMapper.toEntity(requestDto);
            Company savedCompany = companyService.createCompany(company);

            log.info("Company created successfully | id={} | companyName={}", savedCompany.getId(), savedCompany.getCompanyName());

            return ResponseEntity.ok(
                    ApiResponse.success("Company created successfully", savedCompany)
            );
        } catch (Exception e) {
            log.error("Error creating company | companyName={}", requestDto.getCompanyName(), e);
            throw e;
        }
    }


    // List + Search + Pagination
    @GetMapping
    public ResponseEntity<ApiResponse<Page<Company>>> getCompanies(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {

        log.info("GET /api/companies - Fetching companies | search={} | page={} | size={}", search, page, size);

        try {
            Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
            Page<Company> companies = companyService.getCompanies(search, pageable);

            log.info("Companies fetched successfully | totalElements={} | totalPages={} | currentPage={}",
                    companies.getTotalElements(), companies.getTotalPages(), companies.getNumber());

            return ResponseEntity.ok(
                    ApiResponse.success("Companies fetched successfully", companies)
            );
        } catch (Exception e) {
            log.error("Error fetching companies | search={} | page={} | size={}", search, page, size, e);
            throw e;
        }
    }

    // Get company by id
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Company>> getCompanyById(
            @PathVariable Long id) {

        log.info("GET /api/companies/{} - Fetching company by id", id);

        try {
            Company company = companyService.getCompanyById(id);

            log.info("Company fetched successfully | id={} | companyName={}", company.getId(), company.getCompanyName());

            return ResponseEntity.ok(
                    ApiResponse.success("Company fetched successfully", company)
            );
        } catch (Exception e) {
            log.error("Error fetching company by id | id={}", id, e);
            throw e;
        }
    }


    // Update company
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Company>> updateCompany(
            @PathVariable Long id,
            @Valid @RequestBody CompanyRequestDto requestDto) {

        log.info("PUT /api/companies/{} - Updating company | companyName={}", id, requestDto.getCompanyName());

        try {
            Company company = CompanyMapper.toEntity(requestDto);
            Company updatedCompany = companyService.updateCompany(id, company);

            log.info("Company updated successfully | id={} | companyName={}", updatedCompany.getId(), updatedCompany.getCompanyName());

            return ResponseEntity.ok(
                    ApiResponse.success("Company updated successfully", updatedCompany)
            );
        } catch (Exception e) {
            log.error("Error updating company | id={} | companyName={}", id, requestDto.getCompanyName(), e);
            throw e;
        }
    }

    // Delete company
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCompany(@PathVariable Long id) {

        log.info("DELETE /api/companies/{} - Request received", id);

        try {
            companyService.deleteCompany(id);

            log.info("Company deleted successfully | id={}", id);

            return ResponseEntity.ok(
                    ApiResponse.success("Company deleted successfully", null)
            );
        } catch (Exception e) {
            log.error("Error deleting company | id={}", id, e);
            throw e;
        }
    }
}
