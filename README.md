# CadBox

This project is a web application built using Node.js, React, and SQLite. It consists of a backend server that handles API requests and a frontend application that provides a user interface for interacting with the backend.

## Project Structure

```
my-web-app
├── backend
│   ├── src
│   │   ├── server.js        # Entry point for the backend server
│   │   ├── db
│   │   │   └── sqlite.js    # SQLite database connection and management
│   │   └── routes
│   │       └── records.js   # API routes for handling records
│   ├── package.json          # Backend dependencies and scripts
│   └── README.md             # Documentation for the backend
├── frontend
│   ├── src
│   │   ├── App.jsx          # Main component of the React application
│   │   ├── components
│   │   │   └── RecordForm.jsx # Form component for user input
│   │   └── index.js         # Entry point for the React application
│   ├── package.json          # Frontend dependencies and scripts
│   └── README.md             # Documentation for the frontend
└── README.md                 # Overall documentation for the project
```

## Getting Started

### Prerequisites

- Node.js
- npm (Node Package Manager)

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   cd my-web-app
   ```
2. Install backend dependencies:

   ```
   cd backend
   npm install
   ```
3. Install frontend dependencies:

   ```
   cd ../frontend
   npm install
   ```

### Running the Application

1. Start the backend server:

   ```
   cd backend
   node src/server.js
   ```
2. Start the frontend application:

   ```
   cd frontend
   npm start
   ```

### Usage

- Access the frontend application in your web browser at `http://localhost:3000`.
- Use the form to input data for usuario, data inicial, data final, componente, and quantidade.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.
