const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// --- API ROUTES ---

// GET /api/events (Includes club and venue details)
app.get('/api/events', (req, res) => {
    const query = `
        SELECT e.id, e.name, e.date, e.description, 
               c.name as club_name, v.name as venue_name, v.timings as venue_timings
        FROM Events e
        LEFT JOIN Clubs c ON e.club_id = c.id
        LEFT JOIN Venues v ON e.venue_id = v.id
    `;
    db.all(query, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// POST /api/events
app.post('/api/events', (req, res) => {
    const { name, date, description, club_id, venue_id } = req.body;
    db.run(
        `INSERT INTO Events (name, date, description, club_id, venue_id) VALUES (?, ?, ?, ?, ?)`,
        [name, date, description, club_id, venue_id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID });
        }
    );
});

// GET /api/participants (Optional query param ?event_id=...)
app.get('/api/participants', (req, res) => {
    const { event_id } = req.query;
    if (event_id) {
        const query = `
            SELECT p.id, p.name, p.email, p.college 
            FROM Participants p
            JOIN Event_Participants ep ON p.id = ep.participant_id
            WHERE ep.event_id = ?
        `;
        db.all(query, [event_id], (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(rows);
        });
    } else {
        db.all(`SELECT * FROM Participants`, [], (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(rows);
        });
    }
});

// POST /api/participants/register
app.post('/api/participants/register', (req, res) => {
    const { name, email, college, event_id } = req.body;

    // First insert or get participant
    db.get(`SELECT id FROM Participants WHERE email = ?`, [email], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        
        const registerToEvent = (participantId) => {
            db.run(`INSERT INTO Event_Participants (event_id, participant_id) VALUES (?, ?)`, [event_id, participantId], function(err) {
                if (err) return res.status(500).json({ error: 'Already registered or ' + err.message });
                res.json({ message: 'Registered successfully', participant_id: participantId });
            });
        };

        if (row) {
            registerToEvent(row.id);
        } else {
            db.run(`INSERT INTO Participants (name, email, college) VALUES (?, ?, ?)`, [name, email, college], function(err) {
                if (err) return res.status(500).json({ error: err.message });
                registerToEvent(this.lastID);
            });
        }
    });
});

// GET /api/sponsors
app.get('/api/sponsors', (req, res) => {
    db.all(`SELECT * FROM Sponsors`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// GET /api/budget
app.get('/api/budget', (req, res) => {
    const query = `
        SELECT b.id, b.allocated, b.spent, e.name as event_name,
               (b.allocated - b.spent) as remaining
        FROM Budget b
        LEFT JOIN Events e ON b.event_id = e.id
    `;
    db.all(query, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// GET /api/venues
app.get('/api/venues', (req, res) => {
    const query = `
        SELECT v.id, v.name, v.capacity, v.timings, p.name as poc_name, p.phone as poc_phone
        FROM Venues v
        LEFT JOIN POCs p ON v.poc_id = p.id
    `;
    db.all(query, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// GET /api/goodies
app.get('/api/goodies', (req, res) => {
    const query = `
        SELECT g.id, g.name, e.name as event_name, s.name as sponsor_name
        FROM Goodies g
        LEFT JOIN Events e ON g.event_id = e.id
        LEFT JOIN Sponsors s ON g.sponsor_id = s.id
    `;
    db.all(query, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
