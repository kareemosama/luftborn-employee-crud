# Luftborn Employee Manager

A basic CRUD application for managing employees, built for the Luftborn .NET Code Test.

## Tech stack

- **Backend**: ASP.NET Core Web API (.NET 10), EF Core + SQLite
- **Frontend**: Angular (standalone components, TypeScript, SCSS)

## Architecture

The backend follows a simple layered structure — each layer has one responsibility:

```
Controllers  -> HTTP concerns only (routing, status codes)
Services     -> business logic & validation (e.g. duplicate email checks)
Repositories -> data access (wraps EF Core DbContext)
Models       -> EF Core entities
DTOs         -> API request/response contracts (never expose EF entities directly)
Data         -> DbContext + migrations
```

The frontend mirrors this with a `core/` (services, models) and `features/employees/` (list + form components) structure, so new entities/pages can be added as isolated feature folders.

No CQRS, message queues, or microservices — deliberately avoided as over-engineering for a CRUD-scoped test. The layering is the seam where you'd introduce caching, pagination, or additional services later without a rewrite.

## Prerequisites

- [.NET SDK 10](https://dotnet.microsoft.com/download) (or any 8+ SDK, edit `TargetFramework` in the `.csproj` if you use a different major version)
- [Node.js 20+](https://nodejs.org/) and npm
- Angular CLI (`npm install -g @angular/cli`) — optional, `npx ng` also works without a global install

## Installation & running locally

### 1. Backend (ASP.NET Core API)

```bash
cd backend/LuftbornEmployeeApp.Api
dotnet restore
dotnet ef database update   # creates luftborn_employees.db and applies migrations
dotnet run
```

The API starts on `http://localhost:5132`. Swagger UI (interactive API docs/testing) is available at `http://localhost:5132/swagger` in Development.

> If `dotnet ef` isn't recognized, install the tool once: `dotnet tool install --global dotnet-ef`

### 2. Frontend (Angular)

```bash
cd frontend
npm install
npm start          # equivalent to: ng serve
```

The app starts on `http://localhost:4200`. Make sure the backend is already running — the frontend calls it directly.

### Running both from an IDE

- **Backend**: open `LuftbornEmployeeApp.slnx` (or the `.csproj` directly) in Visual Studio and press **F5** / Run.
- **Frontend**: open the `frontend/` folder in VS Code, open a terminal, run `npm start`.

## Configuration

Configuration is kept in plain files outside the compiled code, so values can be changed after a build without recompiling.

### Backend — `appsettings.json`

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Data Source=luftborn_employees.db"
  },
  "Cors": {
    "AllowedOrigins": [ "http://localhost:4200" ]
  }
}
```

- `ConnectionStrings:DefaultConnection` — the SQLite DB path. Change to point at a different file/location, or swap the `UseSqlite(...)` call in `Program.cs` for `UseSqlServer(...)` etc. if you want a different database engine.
- `Cors:AllowedOrigins` — list of origins allowed to call the API. Add your deployed frontend's URL here.

For environment-specific overrides, add `appsettings.Production.json` next to `appsettings.json` — ASP.NET Core automatically loads it when the `ASPNETCORE_ENVIRONMENT` environment variable is set to `Production`, layering on top of the base file (only needs to contain the values that differ).

### Frontend — `public/config.json`

```json
{ "apiBaseUrl": "http://localhost:5132/api" }
```

This file is copied as-is into every build output (`dist/frontend/browser/config.json`) and is fetched once at app startup before anything renders. To point the frontend at a different backend, **edit this file directly in the built output** — no rebuild required.

## Deploying

### 1. Build for production

```bash
# Backend
cd backend/LuftbornEmployeeApp.Api
dotnet publish -c Release -o ./publish

# Frontend
cd frontend
ng build --configuration production
```

- Backend output: `backend/LuftbornEmployeeApp.Api/publish/` — a self-contained folder runnable via `dotnet LuftbornEmployeeApp.Api.dll` on any machine with the matching .NET runtime.
- Frontend output: `frontend/dist/frontend/browser/` — static HTML/JS/CSS, deployable to any static host.

### 2. Choose a topology

**Option A — Two separate hosts** (frontend static host + backend API host, e.g. Azure Static Web Apps + Azure App Service):
- Edit `dist/frontend/browser/config.json` to the backend's real absolute URL.
- Edit `publish/appsettings.json` → `Cors:AllowedOrigins` to include the frontend's real deployed URL.

**Option B — Single host** (ASP.NET Core serves the Angular build as static files — no CORS needed):
- Copy `dist/frontend/browser/*` into the backend's `wwwroot/` folder before/after publish.
- Add `app.UseStaticFiles();` and `app.MapFallbackToFile("index.html");` in `Program.cs`.
- Leave `config.json`'s `apiBaseUrl` as a relative `/api` — same-origin, no cross-origin config needed.

### 3. Run

```bash
cd publish
dotnet LuftbornEmployeeApp.Api.dll
```

Set `ASPNETCORE_ENVIRONMENT=Production` as an environment variable on the host if using an `appsettings.Production.json` override.

## Testing the API

With the backend running, open `http://localhost:5132/swagger` and try each endpoint:

- `GET /api/employees` — list all
- `GET /api/employees/{id}` — get one (404 if not found)
- `POST /api/employees` — create (400 on invalid payload, 409 on duplicate email)
- `PUT /api/employees/{id}` — update (404 if not found, 409 on duplicate email)
- `DELETE /api/employees/{id}` — delete (204, or 404 if not found)

## Viewing the SQLite database

The database file is at `backend/LuftbornEmployeeApp.Api/luftborn_employees.db`. Open it with:
- VS Code's **SQLite Viewer** extension, or
- Visual Studio's **SQLite/SQL Server Compact Toolbox** extension, or
- [DB Browser for SQLite](https://sqlitebrowser.org/)

## Notes

- SSO (optional task) was not implemented in this submission — the focus was a clean, well-tested CRUD implementation. See the codebase's layering (Services/Repositories with interfaces) for where JWT bearer auth + `[Authorize]` would be added if extended.
