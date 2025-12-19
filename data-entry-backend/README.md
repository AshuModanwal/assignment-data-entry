## Data Entry Backend

This project is a Spring Boot backend for a data entry system that manages Company and Driver records.  
It exposes REST APIs consumed by the React + TypeScript frontend and returns responses wrapped in a common `ApiResponse<T>` format.

### Tech stack

- Spring Boot 4 (Spring MVC, Spring Data JPA)
- PostgreSQL as the primary database
- Hibernate as the JPA provider
- Spring Validation for request validation
- Spring Security (minimal / optional authentication)
- Maven for build and dependency management
- Logback for logging

### Architecture

The code is organized using a standard layered architecture:

- **Controller layer (`controller` package)**  
  REST controllers for Company and Driver resources.  
  They:
  - Accept and validate request DTOs.
  - Delegate business logic to services.
  - Return responses wrapped in `ApiResponse<T>`.

- **Service layer (`service` and `service.impl` packages)**  
  Contains business logic for Company and Driver modules.  
  Services handle:
  - Input validation beyond basic annotations where needed.
  - Coordination between repositories and mappers.
  - Construction of paginated responses for list endpoints.

- **Repository layer (`repository` package)**  
  JPA repositories for `Company`, `Driver`, and `AdminUser` entities.  
  They provide:
  - Basic CRUD operations.
  - Query methods used for search and pagination.

- **Entity and DTO layer (`entity`, `dto`, `mapper` packages)**  
  - `entity` contains JPA entities mapped to database tables.
  - `dto` contains request/response DTOs used by controllers.
  - `mapper` contains mapping logic between entities and DTOs.

- **Utility & configuration (`config`, `util`, `exception` packages)**  
  - Security configuration and minimal authentication setup.
  - Centralized exception handling using a global exception handler.
  - Data initialization utilities for seeding basic data where required.

### Pagination and search

List endpoints for Company and Driver support pagination and optional search:

- Pagination uses Spring Data `Page<T>` and is controlled via query parameters:
  - `page` – zero-based page index.
  - `size` – page size.
- Search parameters (for example, name, registration number, city, email, etc.) are provided via query parameters and applied in repository queries or service-level filters.
- Responses for list endpoints are wrapped in `ApiResponse<PageResponse<T>>`, where `PageResponse` contains:
  - `content` – list of items.
  - `totalElements`, `totalPages`, `size`, `number`, `first`, `last`.

The frontend relies on this structure to render tables with paging and search results.

### Logging

Logging is configured via `logback-spring.xml` and writes to the `logs` directory:

- Log files are split by level:
  - `info-*.log`, `warn-*.log`, `error-*.log`, plus consolidated `common.log`.
- Rolling policies are configured so logs rotate by date/time.
- The application uses standard SLF4J logging from controllers, services, and other layers.

The log configuration is intended for local development and assignment usage; no changes are required to run the project.

### API endpoints

All endpoints return an `ApiResponse<T>` wrapper:

```json
{
  "success": true,
  "message": "optional human-readable message",
  "data": { },
  "timestamp": "2025-01-01T12:00:00Z"
}
```

#### Company APIs

- `GET /api/companies`  
  Paginated list of companies with optional search parameters.

- `GET /api/companies/{id}`  
  Get a single company by ID.

- `POST /api/companies`  
  Create a new company from a request DTO.

- `PUT /api/companies/{id}`  
  Update an existing company.

- `DELETE /api/companies/{id}`  
  Delete a company. Returns an `ApiResponse<Void>`/`ApiResponse<null>` indicating success or failure.

#### Driver APIs

- `GET /api/drivers`  
  Paginated list of drivers with optional search parameters.

- `GET /api/drivers/{id}`  
  Get a single driver by ID.

- `POST /api/drivers`  
  Create a new driver from a request DTO.

- `PUT /api/drivers/{id}`  
  Update an existing driver.

- `DELETE /api/drivers/{id}`  
  Delete a driver. Returns an `ApiResponse<Void>`/`ApiResponse<null>` indicating success or failure.

### Authentication

The project includes minimal Spring Security configuration.  
Authentication is lightweight and mainly intended to support basic scenarios or simple admin access. For local development and for the purposes of this assignment, authentication is optional and kept minimal so that the frontend can interact with the APIs without complex setup.

### Running the backend locally

**Prerequisites**

- JDK 21
- Maven
- PostgreSQL running and accessible with a database/user matching the configuration in `application.yml`

**Steps**

1. Configure your database in `src/main/resources/application.yml` (database URL, username, password, and schema settings).

2. From the `data-entry-backend` directory, build and run:

   ```bash
   mvn spring-boot:run
   ```

   or build a jar and run it:

   ```bash
   mvn clean package
   java -jar target/data-entry-backend-0.0.1-SNAPSHOT.jar
   ```

3. The application will start on the port configured in `application.yml` (default is usually `8080`).

The frontend is expected to call this backend at the configured base URL (for example `http://localhost:8080`), using the Company and Driver APIs described above.


