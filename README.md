# AVIVO User Management Application

A React-based user management application that displays and manages user data from the DummyJSON API.

## Features

- **Display User List**: Shows user information including name, company name, role, and country in a table format
- **Refresh Button**: Fetches the latest user data from the API
- **Search Functionality**: Filter users by name, company name, role, or country
- **Add User**: Add new users to the local state (static, doesn't interact with API)
- **Delete User**: Remove users from the displayed list (local state only)

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Chakra UI** - Component library
- **Axios** - HTTP client for API calls

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Clone the repository or extract the project files

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Production Build

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Docker Setup

### Using Docker Compose (Recommended)

```bash
docker-compose up --build
```

The application will be available at `http://localhost:8080`

### Using Docker directly

1. Build the Docker image:
```bash
docker build -t avivo-user-management .
```

2. Run the container:
```bash
docker run -p 8080:3000 avivo-user-management
```

The application will be available at `http://localhost:8080`

## Project Structure

```
React-app/
├── src/
│   ├── components/
│   │   ├── UserList.jsx       # Main component managing user state
│   │   ├── SearchBar.jsx       # Search input component
│   │   └── AddUserModal.jsx    # Modal for adding new users
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # Application entry point
│   └── index.css               # Global styles
├── Dockerfile                  # Docker configuration
├── docker-compose.yml          # Docker Compose configuration
├── package.json                # Project dependencies
└── vite.config.js             # Vite configuration
```

## API Integration

The application integrates with the backend API:
- **Endpoint**: `/users` (GET)
- **Base URL**: Configured via `VITE_API_BASE_URL` environment variable (default: `http://localhost:3000`)
- **Response Format**: 
  ```json
  {
    "success": true,
    "total": 30,
    "users": [...]
  }
  ```

### Environment Configuration

Create a `.env` file in the root directory to configure the API base URL:

```env
VITE_API_BASE_URL=http://localhost:3000
```

If not specified, it defaults to `http://localhost:3000`.

## Component Details

### UserList Component
- Manages user state and API calls
- Handles filtering, adding, and deleting users
- Displays users in a table format

### SearchBar Component
- Reusable search input with icon
- Real-time filtering as user types

### AddUserModal Component
- Modal form for adding new users
- Validates required fields
- Adds users to local state only

## Usage

1. **View Users**: The user list is automatically loaded when the application starts
2. **Search**: Type in the search box to filter users by name, company, role, or country
3. **Refresh**: Click the "Refresh" button to fetch the latest data from the API
4. **Add User**: Click the "Add User" button, fill in the form, and submit
5. **Delete User**: Click the delete icon next to any user to remove them from the list

## Notes

- Added users and deletions are stored in local state only and will be lost on page refresh
- The application is optimized for web browsers (desktop view)
- Make sure the backend API is running and accessible before starting the frontend

## License

This project is created for AVIVO AI TECHNOLOGY PRIVATE LIMITED interview assessment.

