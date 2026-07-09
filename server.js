// Save as inventory_server.js at project root level
import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'philemonandrew12@gmail.com',
    database: 'aptech_inventory_db'
});

app.get('/api/inventory', (req, res) => {
    db.query('SELECT * FROM inventory ORDER BY id DESC', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

app.post('/api/inventory', (req, res) => {
    const { asset_name, category, serial_number, unit_price, status, last_inspected } = req.body;
    const queryStr = 'INSERT INTO inventory (asset_name, category, serial_number, unit_price, status, last_inspected) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(queryStr, [asset_name, category, serial_number, unit_price, status, last_inspected], (err, result) => {
        if (err) return res.status(500).json({ message: "Database Write Error: Check for Duplicate Serial Numbers.", error: err });
        res.json({ id: result.insertId, ...req.body });
    });
});

app.put('/api/inventory/:id', (req, res) => {
    const { asset_name, category, serial_number, unit_price, status, last_inspected } = req.body;
    const queryStr = 'UPDATE inventory SET asset_name=?, category=?, serial_number=?, unit_price=?, status=?, last_inspected=? WHERE id=?';
    db.query(queryStr, [asset_name, category, serial_number, unit_price, status, last_inspected, req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ id: req.params.id, ...req.body });
    });
});

app.delete('/api/inventory/:id', (req, res) => {
    db.query('DELETE FROM inventory WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Asset purged from central catalog ledger matrix." });
    });
});

app.listen(5050, () => console.log('Complex Inventory Engine Online tracking port 5050'));