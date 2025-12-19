# Data Entry Frontend

A modern React + TypeScript frontend data entry for managing companies and drivers.

## Features

- **Home Page**: Landing page with navigation to Company and Driver modules
- **Driver Module**:
  - List page with table, search, and pagination
  - Create/Edit form with validation
- **Company Module**:
  - List page with table, search, and pagination
  - Create/Edit form with validation

## Tech Stack

- React 18
- TypeScript
- React Router v6
- Axios for API calls
- Vite for build tooling

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (optional, defaults to `http://localhost:8080`):
```bash
cp .env.example .env
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
  ├── components/      # Reusable UI components
  ├── pages/          # Page components
  ├── services/       # API service layer
  ├── types/          # TypeScript type definitions
  ├── config/         # Configuration files
  └── App.tsx         # Main app component with routing
```

## API Configuration

The API base URL can be configured via environment variable `VITE_API_BASE_URL`. Default is `http://localhost:8080`.

## Backend API Endpoints

The frontend expects the following backend endpoints:

- `GET /api/drivers` - List drivers with pagination and search
- `GET /api/drivers/:id` - Get driver by ID
- `POST /api/drivers` - Create driver
- `PUT /api/drivers/:id` - Update driver
- `DELETE /api/drivers/:id` - Delete driver

- `GET /api/companies` - List companies with pagination and search
- `GET /api/companies/:id` - Get company by ID
- `POST /api/companies` - Create company
- `PUT /api/companies/:id` - Update company
- `DELETE /api/companies/:id` - Delete company

