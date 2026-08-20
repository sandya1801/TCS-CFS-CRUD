# Users CRUD

A full-stack CRUD application for managing users. The solution contains an ASP.NET Core Web API backed by SQLite and a React + TypeScript frontend built with Vite.

## Stack

- **Backend:** .NET 8, ASP.NET Core Web API, Entity Framework Core, SQLite
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS
- **Testing:** Vitest and Testing Library

## Features

- View all users
- Add a user with client-side and server-side validation
- Retrieve a user by ID through the API
- Update and delete users through the API
- Explore the API with Swagger in development

## Prerequisites

- .NET 8 SDK
- Node.js and npm
- Optional: the `dotnet-ef` tool for applying or creating migrations

## Project Structure

```text
backend/UsersApi/   ASP.NET Core API and SQLite data layer
frontend/           React/Vite client
```

## Run the Application

The frontend expects the API to be available at `http://localhost:5002`.

### 1. Start the backend

From the repository root:

```bash
cd backend/UsersApi
dotnet restore
dotnet ef database update
dotnet run --launch-profile http
```

The API is available at `http://localhost:5002`. In development, Swagger is available at `http://localhost:5002/swagger`.

If `dotnet ef` is not installed, install it once with:

```bash
dotnet tool install --global dotnet-ef
```

The SQLite database is created as `backend/UsersApi/users.db` when the migration is applied.

### 2. Start the frontend

Open a second terminal from the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

## API Endpoints

All endpoints use the `/api/Users` route.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/Users` | Return all users |
| `GET` | `/api/Users/{id}` | Return one user |
| `POST` | `/api/Users` | Create a user |
| `PUT` | `/api/Users/{id}` | Update a user |
| `DELETE` | `/api/Users/{id}` | Delete a user |

Example request body:

```json
{
  "name": "Asha Patel",
  "age": 30,
  "city": "Pune",
  "state": "Maharashtra",
  "pincode": "411001"
}
```

## Validation

- `name` is required and must contain 2 to 100 characters.
- `age` is required and must be between 0 and 120.
- `city` and `state` are required.
- `pincode` is required and must contain 4 to 10 characters.

## Frontend Commands

Run these from `frontend/`:

```bash
npm run dev       # Start the development server
npm run build     # Type-check and create a production build
npm run lint      # Run ESLint
npm run test:run  # Run the test suite once
npm test          # Run Vitest in watch mode
npm run preview   # Preview the production build
```

## Configuration

- The API URL is currently defined in `frontend/src/services/userservice.ts` and `frontend/src/pages/UsersList.tsx` as `http://localhost:5002/api/Users`.
- The backend connection string is `Data Source=users.db` in `backend/UsersApi/appsettings.json`.
- Development CORS allows the frontend origin `http://localhost:5173`.