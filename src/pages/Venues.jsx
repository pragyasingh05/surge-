import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Users, Phone } from 'lucide-react';

const Venues = () => {
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/venues')
      .then(res => res.json())
      .then(data => {
        setVenues(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return <div className="text-center py-20 text-muted">Loading Venues...</div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Campus Venues</h1>
        <p className="text-muted">Explore the venues mapped to SURGE activities and contact their POCs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {venues.map((venue, index) => (
          <motion.div 
            key={venue.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="card flex flex-col sm:flex-row gap-6 items-start"
          >
             <div className="bg-primary/20 p-4 rounded-2xl flex-shrink-0">
                <MapPin className="w-10 h-10 text-primary" />
             </div>
             <div className="flex-grow">
                <h3 className="text-2xl font-bold mb-3">{venue.name}</h3>
                
                <div className="grid grid-cols-2 gap-y-2 mb-4 text-sm text-text/80">
                   <div className="flex items-center gap-2"><Users className="w-4 h-4 text-muted"/> Capacity: {venue.capacity}</div>
                   <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-muted"/> {venue.timings}</div>
                </div>

                <div className="bg-background border border-accent/30 p-3 rounded-xl mt-4">
                   <p className="text-xs text-muted mb-1 font-semibold uppercase tracking-wider">Point of Contact</p>
                   <p className="font-medium text-sm">{venue.poc_name || 'Unassigned'}</p>
                   {venue.poc_phone && (
                     <p className="text-sm flex items-center gap-2 mt-1 text-muted"><Phone className="w-3 h-3"/> {venue.poc_phone}</p>
                   )}
                </div>
             </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Venues;
