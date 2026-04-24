import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { IndianRupee, PieChart } from 'lucide-react';

const Budget = () => {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/budget')
      .then(res => res.json())
      .then(data => {
        setBudgets(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  const totalAllocated = budgets.reduce((acc, curr) => acc + curr.allocated, 0);
  const totalSpent = budgets.reduce((acc, curr) => acc + curr.spent, 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard: Budget</h1>
        <p className="text-muted">A high-level view of allocations across all events.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="card bg-primary/10 border-primary/20 flex flex-col items-center justify-center py-10">
           <PieChart className="w-10 h-10 text-primary mb-4" />
           <p className="text-muted font-medium mb-1">Total Budget Allocated</p>
           <h2 className="text-4xl font-black text-text">₹{totalAllocated.toLocaleString()}</h2>
        </div>
        <div className="card bg-secondary/10 border-secondary/20 flex flex-col items-center justify-center py-10">
           <IndianRupee className="w-10 h-10 text-secondary mb-4" />
           <p className="text-muted font-medium mb-1">Total Budget Spent</p>
           <h2 className="text-4xl font-black text-text">₹{totalSpent.toLocaleString()}</h2>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-muted">Loading Budgets...</div>
      ) : (
        <div className="bg-surface rounded-2xl shadow-sm border border-accent/20 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-accent/10 border-b border-accent/20">
                <th className="p-4 font-semibold text-text">Event Name</th>
                <th className="p-4 font-semibold text-text">Allocated (₹)</th>
                <th className="p-4 font-semibold text-text">Spent (₹)</th>
                <th className="p-4 font-semibold text-text">Remaining (₹)</th>
              </tr>
            </thead>
            <tbody>
              {budgets.map((b, i) => (
                <motion.tr 
                  key={b.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="border-b border-accent/10 hover:bg-accent/5 transition-colors"
                >
                  <td className="p-4 font-medium">{b.event_name}</td>
                  <td className="p-4 ">{b.allocated.toLocaleString()}</td>
                  <td className="p-4 text-secondary/80 font-medium">{b.spent.toLocaleString()}</td>
                  <td className="p-4 text-green-600 font-medium">{b.remaining.toLocaleString()}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
};

export default Budget;
