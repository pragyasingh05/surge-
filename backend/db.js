const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'surge.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to SQLite database.');
        db.serialize(() => {
            // Enable foreign keys
            db.run('PRAGMA foreign_keys = ON');

            // 1. Clubs
            db.run(`CREATE TABLE IF NOT EXISTS Clubs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL
            )`);

            // 2. POCs
            db.run(`CREATE TABLE IF NOT EXISTS POCs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT,
                phone TEXT
            )`);

            // 3. Venues
            db.run(`CREATE TABLE IF NOT EXISTS Venues (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                capacity INTEGER,
                timings TEXT,
                poc_id INTEGER,
                FOREIGN KEY (poc_id) REFERENCES POCs(id)
            )`);

            // 4. Events
            db.run(`CREATE TABLE IF NOT EXISTS Events (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                date TEXT,
                description TEXT,
                club_id INTEGER,
                venue_id INTEGER,
                FOREIGN KEY (club_id) REFERENCES Clubs(id),
                FOREIGN KEY (venue_id) REFERENCES Venues(id)
            )`);

            // 5. Participants
            db.run(`CREATE TABLE IF NOT EXISTS Participants (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT UNIQUE,
                college TEXT
            )`);

            // 6. Event_Participants
            db.run(`CREATE TABLE IF NOT EXISTS Event_Participants (
                event_id INTEGER,
                participant_id INTEGER,
                PRIMARY KEY (event_id, participant_id),
                FOREIGN KEY (event_id) REFERENCES Events(id),
                FOREIGN KEY (participant_id) REFERENCES Participants(id)
            )`);

            // 7. Sponsors
            db.run(`CREATE TABLE IF NOT EXISTS Sponsors (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                contribution REAL
            )`);

            // 8. Budget
            db.run(`CREATE TABLE IF NOT EXISTS Budget (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                allocated REAL,
                spent REAL,
                event_id INTEGER,
                FOREIGN KEY (event_id) REFERENCES Events(id)
            )`);

            // 9. Goodies
            db.run(`CREATE TABLE IF NOT EXISTS Goodies (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                event_id INTEGER,
                sponsor_id INTEGER,
                FOREIGN KEY (event_id) REFERENCES Events(id),
                FOREIGN KEY (sponsor_id) REFERENCES Sponsors(id)
            )`);

            // 10. Organizing_Committee
            db.run(`CREATE TABLE IF NOT EXISTS Organizing_Committee (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                member_name TEXT NOT NULL,
                role TEXT
            )`);

            // Insert Dummy Data only if Clubs table is empty
            db.get("SELECT count(*) as count FROM Clubs", (err, row) => {
                if (row && row.count === 0) {
                    console.log("Inserting dummy data...");
                    
                    db.serialize(() => {
                        db.run(`INSERT INTO Clubs (name) VALUES ('Tech Club'), ('Cultural Club'), ('Sports Club'), ('Literature Club')`);
                        db.run(`INSERT INTO POCs (name, email, phone) VALUES 
                            ('Alice', 'alice@surge.com', '+91 9876543210'), 
                            ('Bob', 'bob@surge.com', '+91 8765432109'),
                            ('David', 'david@surge.com', '+91 7654321098')`);
                        
                        db.run(`INSERT INTO Venues (name, capacity, timings, poc_id) VALUES 
                            ('Main Auditorium', 500, '09:00 - 18:00', 1),
                            ('Open Ground', 2000, '10:00 - 22:00', 2),
                            ('Seminar Hall A', 150, '09:00 - 17:00', 3)`);
                        
                        db.run(`INSERT INTO Events (name, date, description, club_id, venue_id) VALUES 
                            ('Hackathon 2026', '2026-05-15', '24-hour coding sprint and hardware hacks', 1, 1),
                            ('Battle of Bands', '2026-05-16', 'Inter-college rock music competition', 2, 2),
                            ('Tech Debate', '2026-05-17', 'Debate on future of AI and robotics', 4, 3)`);
                        
                        db.run(`INSERT INTO Participants (name, email, college) VALUES 
                            ('John Doe', 'john@example.com', 'NITK'),
                            ('Jane Smith', 'jane@example.com', 'IIT Bombay'),
                            ('Alex Mercer', 'alex@example.com', 'BITS Pilani'),
                            ('Sarah Connor', 'sarah@example.com', 'Delhi University')`);
                            
                        db.run(`INSERT INTO Event_Participants (event_id, participant_id) VALUES 
                            (1, 1), (1, 2), (1, 3), (2, 2), (2, 4), (3, 1), (3, 4)`);
                        
                        db.run(`INSERT INTO Sponsors (name, contribution) VALUES 
                            ('TechCorp', 150000), 
                            ('MusicBeat', 50000),
                            ('DevShop', 80000),
                            ('CampusLife', 25000)`);
                        
                        db.run(`INSERT INTO Budget (allocated, spent, event_id) VALUES 
                            (100000, 45000, 1),
                            (50000, 48000, 2),
                            (25000, 5000, 3)`);
                        
                        db.run(`INSERT INTO Goodies (name, event_id, sponsor_id) VALUES 
                            ('Premium Surge T-Shirt', 1, 1), 
                            ('Sony Noise Cancelling Headphones', 2, 2),
                            ('Custom Lanyards', 1, 3),
                            ('Smartwatch', 1, 1),
                            ('Mechanical Keyboard', 1, 3),
                            ('Backpack', 2, 4),
                            ('Wireless Mouse Gadget', 3, 3)`);
                        
                        db.run(`INSERT INTO Organizing_Committee (member_name, role) VALUES 
                            ('Charlie', 'President'), 
                            ('Dave', 'Treasurer'),
                            ('Eve', 'Event Head'),
                            ('Frank', 'Logistics')`);
                    });
                }
            });
        });
    }
});

module.exports = db;
