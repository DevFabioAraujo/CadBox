# My Web App

This project is a web application that consists of a backend built with Node.js and Express, and a frontend developed using React. The application allows users to manage records with specific fields.

## Project Structure

```
my-web-app
├── backend
│   ├── src
│   │   ├── server.js          # Entry point for the backend server
│   │   ├── db
│   │   │   └── sqlite.js      # SQLite database connection handling
│   │   └── routes
│   │       └── records.js     # API routes for managing records
│   ├── package.json            # Backend dependencies and scripts
│   └── README.md               # Documentation for the backend
├── frontend
│   ├── src
│   │   ├── App.jsx            # Main React component
│   │   ├── components
│   │   │   └── RecordForm.jsx  # Form component for record input
│   │   └── index.js           # Entry point for the React application
│   ├── package.json            # Frontend dependencies and scripts
│   └── README.md               # Documentation for the frontend
└── README.md                   # Overall project documentation
```

## Getting Started

### Prerequisites

- Node.js
- npm (Node Package Manager)
- SQLite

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
   cd frontend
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

- Access the frontend application in your browser at `http://localhost:3000`.
- Use the form to input records with the following fields:
  - Usuario
  - Data Inicial
  - Data Final
  - Componente
  - Quantidade

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.

## License

This project is licensed under the MIT License.