import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake } from 'lucide-react';

const Sponsors = () => {
  const [sponsors, setSponsors] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/sponsors')
      .then(res => res.json())
      .then(setSponsors)
      .catch(err => console.error(err));
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Our Trusted Partners</h1>
        <p className="text-muted">The sponsors making SURGE possible.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {sponsors.map((sponsor, index) => (
          <motion.div 
            key={sponsor.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card flex flex-col items-center justify-center text-center p-8"
          >
             <HeartHandshake className="w-12 h-12 text-secondary mb-4" />
             <h3 className="text-2xl font-bold mb-2">{sponsor.name}</h3>
             <p className="text-sm text-primary font-bold bg-primary/10 px-3 py-1 rounded-full">
               Contribution: ₹{sponsor.contribution.toLocaleString()}
             </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Sponsors;
