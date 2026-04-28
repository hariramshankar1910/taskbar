# Task Board Application

## Tech Stack
- **Backend:** .NET 6 Web API, Dapper
- **Frontend:** React, Redux Toolkit
- **Database:** SQL Server
- **API Testing:** Swagger

## Setup Instructions

### Backend:
- Open solution in Visual Studio
- Update connection string in `appsettings.json`
- Run database scripts (table + stored procedures)
- Run API using:
  ```bash
  dotnet run
  ```
- Swagger URL:
  `https://localhost:7233/swagger`

### Frontend:
- Navigate to React folder:
  ```bash
  cd taskbar
  ```
- Install dependencies:
  ```bash
  npm install
  ```
- Start app:
  ```bash
  npm start
  ```
- App runs on:
  `http://localhost:3000`

## API Details

### Endpoints:
- **`GET /api/tasks`** - Get all tasks
- **`GET /api/tasks/{id}`** - Get task by ID
- **`POST /api/tasks`** - Create or update task (Upsert)
- **`DELETE /api/tasks/{id}`** - Delete task

## Database Design

### Table: Tasks
- `Id` (int, PK)
- `Title` (string)
- `Description` (string)
- `Status` (Todo, InProgress, Done)
- `CreatedAt` (datetime)
- `UpdatedAt` (datetime)

### Stored Procedures:
- `sp_GetAllTasks`
- `sp_GetTaskById`
- `sp_UpsertTask`
- `sp_DeleteTask`

## Design Decisions
- Used Dapper for lightweight data access
- Used Stored Procedures for better control and performance
- Implemented Repository pattern with Interface
- Used Redux Toolkit for state management
- Used async/await for non-blocking operations
- Upsert pattern used for insert/update to simplify API

## Features Completed
- Create Task
- Get All Tasks
- Get Task by ID
- Update Task
- Delete Task
- Redux integration
- API integration with React
- Basic UI for task list

## Features Not Completed / Future Improvements
- Authentication / Authorization
- Advanced UI styling
- Pagination / Filtering
- Unit Testing
- Drag and Drop (Kanban board)

## Notes
- CORS enabled for frontend-backend communication
- Ensure backend is running before frontend
