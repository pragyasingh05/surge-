import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, MapPin, Building, Info } from 'lucide-react';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/events')
      .then(res => res.json())
      .then(data => {
        setEvents(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) {
    return <div className="text-center py-20 text-muted">Loading Events...</div>;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Events Directory</h1>
          <p className="text-muted">Discover and register for the latest events.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event, index) => (
          <motion.div 
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card flex flex-col h-full"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold tracking-tight">{event.name}</h3>
              <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-1 rounded-md">
                {event.club_name}
              </span>
            </div>
            
            <p className="text-muted text-sm mb-6 flex-grow">{event.description}</p>
            
            <div className="space-y-2 mb-6">
              <div className="flex items-center text-sm text-text/80">
                <CalendarIcon className="w-4 h-4 mr-3 text-secondary" />
                {event.date}
              </div>
              <div className="flex items-center text-sm text-text/80">
                <MapPin className="w-4 h-4 mr-3 text-secondary" />
                {event.venue_name} <span className="text-muted text-xs ml-2">({event.venue_timings})</span>
              </div>
            </div>
            
            <button className="btn-secondary w-full py-2.5 mt-auto text-sm font-semibold flex justify-center items-center gap-2">
              <Info className="w-4 h-4"/> View Details
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Events;
