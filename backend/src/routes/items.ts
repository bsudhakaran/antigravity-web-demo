import express from 'express';
import db from '../db';

const router = express.Router();

// Get all items
router.get('/', (req, res) => {
    db.all(`SELECT * FROM items`, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ data: rows });
    });
});

// Create item
router.post('/', (req, res) => {
    const { name, description, date } = req.body;
    db.run(`INSERT INTO items (name, description, date) VALUES (?, ?, ?)`, [name, description, date], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ id: this.lastID, name, description, date });
    });
});

// Delete item
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    db.run(`DELETE FROM items WHERE id = ?`, [id], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Deleted', changes: this.changes });
    });
});

export default router;
