import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Events from './pages/Events';
import Participants from './pages/Participants';
import Sponsors from './pages/Sponsors';
import Budget from './pages/Budget';
import Venues from './pages/Venues';
import Goodies from './pages/Goodies';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <nav className="bg-surface/80 backdrop-blur-md sticky top-0 z-50 border-b border-accent/20 px-8 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold tracking-tight">SURGE<span className="text-primary">.</span></Link>
          <div className="flex gap-6 items-center font-medium">
            <Link to="/events" className="hover:text-primary transition-colors">Events</Link>
            <Link to="/participants" className="hover:text-primary transition-colors">Participants</Link>
            <Link to="/venues" className="hover:text-primary transition-colors">Venues</Link>
            <Link to="/budget" className="hover:text-primary transition-colors">Admin Budget</Link>
            <Link to="/goodies" className="hover:text-primary transition-colors">Goodies</Link>
          </div>
        </nav>
        
        <main className="flex-grow p-8 max-w-7xl mx-auto w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/participants" element={<Participants />} />
            <Route path="/sponsors" element={<Sponsors />} />
            <Route path="/budget" element={<Budget />} />
            <Route path="/venues" element={<Venues />} />
            <Route path="/goodies" element={<Goodies />} />
          </Routes>
        </main>
        
        <footer className="py-8 text-center text-muted text-sm items-center border-t border-accent/20">
          <p>© {new Date().getFullYear()} SURGE Fest. Central Database Management.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
