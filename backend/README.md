# Backend Application

This is the backend part of the web application, which is built using Node.js and Express. It provides an API for managing records in an SQLite database.

## Project Structure

- **src/**: Contains the source code for the backend application.
  - **server.js**: Entry point of the application. Sets up the Express server and middleware.
  - **db/**: Contains database-related files.
    - **sqlite.js**: Handles SQLite database connection and queries.
  - **routes/**: Contains route definitions for the API.
    - **records.js**: Defines API routes for creating, reading, updating, and deleting records.

## Installation

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install the dependencies:
   ```
   npm install
   ```

## Running the Application

To start the server, run the following command in the backend directory:
```
npm start
```

The server will start on the specified port (default is 3000).

## API Endpoints

- **POST /records**: Create a new record.
- **GET /records**: Retrieve all records.
- **GET /records/:id**: Retrieve a specific record by ID.
- **PUT /records/:id**: Update a specific record by ID.
- **DELETE /records/:id**: Delete a specific record by ID.

## Database

The application uses SQLite as the database. Ensure that the database is properly initialized before running the application.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.