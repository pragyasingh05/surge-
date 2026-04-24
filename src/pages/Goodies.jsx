import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Gift, Award } from 'lucide-react';

const Goodies = () => {
  const [goodies, setGoodies] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/goodies')
      .then(res => res.json())
      .then(setGoodies)
      .catch(err => console.error(err));
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Event Goodies</h1>
        <p className="text-muted">Exclusive merch and prizes distributed during the fest.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {goodies.map((goody, index) => (
          <motion.div 
            key={goody.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="card relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-20 h-20 bg-accent/20 rounded-bl-full -z-10"></div>
             
             <Gift className="w-8 h-8 text-pink-400 mb-4" />
             <h3 className="text-xl font-bold mb-4">{goody.name}</h3>
             
             <div className="space-y-2 text-sm text-muted">
                <p className="flex items-center gap-2">
                   <Award className="w-4 h-4 text-primary" /> {goody.event_name}
                </p>
                <p className="flex items-center gap-2">
                   <span className="font-semibold px-2 py-1 bg-surface border border-accent rounded-md text-xs">
                     Sponsored by {goody.sponsor_name}
                   </span>
                </p>
             </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Goodies;
