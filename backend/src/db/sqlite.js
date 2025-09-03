const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.resolve(__dirname, 'database.db');

let db;

function initializeDatabase() {
    db = new sqlite3.Database(DB_PATH, (err) => {
        if (err) {
            console.error('Error opening database ' + err.message);
        } else {
            console.log('Connected to the SQLite database.');
            db.run(`CREATE TABLE IF NOT EXISTS records (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                usuario TEXT NOT NULL,
                data_inicial TEXT NOT NULL,
                data_final TEXT NOT NULL,
                componente TEXT NOT NULL,
                quantidade INTEGER NOT NULL
            )`, (err) => {
                if (err) {
                    console.error('Error creating table ' + err.message);
                }
            });
        }
    });
}

function getDb() {
    return db;
}

module.exports = {
    initializeDatabase,
    getDb
};