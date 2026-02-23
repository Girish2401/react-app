# AVIVO User Management

React application for managing and displaying user data.

## Features

- Display user list with name, company, role, and country
- Search and filter users
- Add new users to local state
- Delete users from local state
- Refresh data from backend API

## Prerequisites
- Backend API running on port 3000

## Installation

```bash
npm install
```

## Running the Application

### Development

### Docker

```bash
docker-compose up --build
```

Application runs on http://localhost:8080

## Configuration
```
VITE_API_BASE_URL=http://localhost:3000
```

Default backend URL is http://localhost:3000
```

## Usage

1. Start backend API on port 3000
2. start Docker container
3. View, search, add, or delete users in the interface

## Notes

- Added/deleted users are stored in local state only
- fields which are displayed in the table are only added to add user modal UI.
- Backend API must be running before starting frontend
