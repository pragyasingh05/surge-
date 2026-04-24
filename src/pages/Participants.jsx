import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, GraduationCap } from 'lucide-react';

const Participants = () => {
  const [participants, setParticipants] = useState([]);
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch all events for filter
    fetch('http://localhost:5000/api/events')
      .then(res => res.json())
      .then(setEvents);
  }, []);

  useEffect(() => {
    setLoading(true);
    const url = selectedEvent 
      ? `http://localhost:5000/api/participants?event_id=${selectedEvent}`
      : `http://localhost:5000/api/participants`;
      
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setParticipants(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, [selectedEvent]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-bold mb-2">Participants List</h1>
          <p className="text-muted">Currently viewing registered students across the campus.</p>
        </div>
        
        <select 
          className="input-field md:max-w-xs"
          value={selectedEvent}
          onChange={(e) => setSelectedEvent(e.target.value)}
        >
          <option value="">All Events</option>
          {events.map(ev => (
            <option key={ev.id} value={ev.id}>{ev.name}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="text-center py-20 text-muted">Loading Participants...</div>
      ) : (
        <div className="bg-surface rounded-2xl shadow-sm border border-accent/20 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-accent/10 border-b border-accent/20">
                <th className="p-4 font-semibold text-text">Name</th>
                <th className="p-4 font-semibold text-text">Email</th>
                <th className="p-4 font-semibold text-text">College</th>
              </tr>
            </thead>
            <tbody>
              {participants.length === 0 ? (
                <tr>
                  <td colSpan="3" className="p-8 text-center text-muted">No participants found for this query.</td>
                </tr>
              ) : (
                participants.map((p, i) => (
                  <motion.tr 
                    key={p.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-accent/10 hover:bg-accent/5 transition-colors"
                  >
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                        {p.name.charAt(0)}
                      </div>
                      <span className="font-medium">{p.name}</span>
                    </td>
                    <td className="p-4 text-muted flex items-center gap-2">
                       <Mail className="w-4 h-4"/> {p.email}
                    </td>
                    <td className="p-4 text-muted"><span className="flex items-center gap-2"><GraduationCap className="w-4 h-4"/>{p.college}</span></td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
};

export default Participants;
