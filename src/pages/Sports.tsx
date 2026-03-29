import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import GlassCard from '@/components/GlassCard';
import Navbar from '@/components/Navbar';

const sports = [
  { name: 'Football', icon: '⚽', desc: 'Master the beautiful game with world-class training programs.' },
  { name: 'Basketball', icon: '🏀', desc: 'Elevate your court skills with professional coaching.' },
  { name: 'Cricket', icon: '🏏', desc: 'Perfect your technique from batting to bowling.' },
  { name: 'Tennis', icon: '🎾', desc: 'Sharpen your serve and rally with precision training.' },
  { name: 'Swimming', icon: '🏊', desc: 'Glide through water with championship-level form.' },
  { name: 'Athletics', icon: '🏃', desc: 'Push your speed and endurance to the limit.' },
  { name: 'Boxing', icon: '🥊', desc: 'Build power, agility, and ring intelligence.' },
  { name: 'Volleyball', icon: '🏐', desc: 'Spike your way to team victory.' },
];

const Sports = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary gold-glow mb-4">Our Sports</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">Choose your discipline and begin your journey to greatness.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sports.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <GlassCard className="text-center h-full flex flex-col">
                <span className="text-5xl mb-4 block">{s.icon}</span>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">{s.name}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{s.desc}</p>
                <Link to="/signup">
                  <Button size="sm" className="bg-primary text-primary-foreground hover:bg-gold-glow w-full">Register</Button>
                </Link>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Sports;
