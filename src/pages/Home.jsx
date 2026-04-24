import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Calendar, MapPin, Users } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-primary/80 text-sm font-semibold mb-6">
          <Sparkles className="w-4 h-4" />
          <span>The Central Event Management Protocol</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-text/90">
          SURGE <span className="text-primary italic">2026</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted mb-10 max-w-2xl mx-auto leading-relaxed">
          Welcome to the ultimate college fest experience. A seamless DBMS-driven platform for managing events, sponsorships, tracking budgets, and more.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/events" className="btn-primary flex items-center gap-2">
            <Calendar className="w-5 h-5" /> Explore Events
          </Link>
          <Link to="/participants" className="btn-secondary flex items-center gap-2">
            <Users className="w-5 h-5" /> View Participants
          </Link>
        </div>
      </motion.div>
      
      <motion.div 
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ delay: 0.5, duration: 0.8 }}
         className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl"
      >
          <div className="card text-left">
             <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4 text-primary">
               <Calendar />
             </div>
             <h3 className="text-xl font-bold mb-2">50+ Events</h3>
             <p className="text-muted text-sm">From hackathons to battle of bands, track them all in real-time.</p>
          </div>
          <div className="card text-left">
             <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4 text-secondary">
               <MapPin />
             </div>
             <h3 className="text-xl font-bold mb-2">Across Campus</h3>
             <p className="text-muted text-sm">Multiple venues managed systematically using relational mapping.</p>
          </div>
          <div className="card text-left">
             <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center mb-4 text-pink-400">
               <Users />
             </div>
             <h3 className="text-xl font-bold mb-2">10,000+ Students</h3>
             <p className="text-muted text-sm">Huge participation capacity handled with SQL scalability.</p>
          </div>
      </motion.div>
    </div>
  );
};

export default Home;
