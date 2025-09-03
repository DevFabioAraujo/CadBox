const express = require('express');
const router = express.Router();
const db = require('../db/sqlite');

// Create a new record
router.post('/', async (req, res) => {
    const { usuario, dataInicial, dataFinal, componente, quantidade } = req.body;
    try {
        const result = await db.run('INSERT INTO records (usuario, data_inicial, data_final, componente, quantidade) VALUES (?, ?, ?, ?, ?)', [usuario, dataInicial, dataFinal, componente, quantidade]);
        res.status(201).json({ id: result.lastID, usuario, dataInicial, dataFinal, componente, quantidade });
    } catch (error) {
        res.status(500).json({ error: 'Failed to create record' });
    }
});

// Get all records
router.get('/', async (req, res) => {
    try {
        const records = await db.all('SELECT * FROM records');
        res.status(200).json(records);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve records' });
    }
});

// Update a record
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { usuario, dataInicial, dataFinal, componente, quantidade } = req.body;
    try {
        await db.run('UPDATE records SET usuario = ?, data_inicial = ?, data_final = ?, componente = ?, quantidade = ? WHERE id = ?', [usuario, dataInicial, dataFinal, componente, quantidade, id]);
        res.status(200).json({ id, usuario, dataInicial, dataFinal, componente, quantidade });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update record' });
    }
});

// Delete a record
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.run('DELETE FROM records WHERE id = ?', [id]);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete record' });
    }
});

module.exports = router;