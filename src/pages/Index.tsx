import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import GlassCard from '@/components/GlassCard';
import Navbar from '@/components/Navbar';
import heroBg from '@/assets/hero-bg.jpg';
import { Trophy, Target, Users, Zap, ArrowRight } from 'lucide-react';

const sports = [
  { name: 'Football', icon: '⚽', desc: 'Train with elite coaches' },
  { name: 'Basketball', icon: '🏀', desc: 'Elevate your game' },
  { name: 'Cricket', icon: '🏏', desc: 'Master every shot' },
  { name: 'Tennis', icon: '🎾', desc: 'Ace your performance' },
  { name: 'Swimming', icon: '🏊', desc: 'Dive into excellence' },
  { name: 'Athletics', icon: '🏃', desc: 'Push your limits' },
];

const features = [
  { icon: Trophy, title: 'Elite Coaching', desc: 'Learn from certified professionals' },
  { icon: Target, title: 'Track Progress', desc: 'Monitor your growth in real-time' },
  { icon: Users, title: 'Team Management', desc: 'Seamless coach-player coordination' },
  { icon: Zap, title: 'Instant Updates', desc: 'Stay connected with your team' },
];

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Hero */}
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-primary gold-glow mb-6">
          Train Like a Champion
        </h1>
        <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-10">
          Join the ultimate sports platform where elite athletes, dedicated coaches, and champions are made.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/login">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-gold-glow text-lg px-8 py-6 animate-pulse-gold">
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link to="/sports">
            <Button size="lg" variant="outline" className="border-primary/40 text-primary hover:bg-primary/10 text-lg px-8 py-6">
              Explore Sports
            </Button>
          </Link>
        </div>
      </motion.div>
    </section>

    {/* Features */}
    <section className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-display font-bold text-center text-primary mb-16"
        >
          Why SportElite?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="text-center h-full">
                <f.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Sports */}
    <section className="py-24 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-primary mb-16">
          Explore Sports
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sports.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <GlassCard className="text-center cursor-pointer">
                <span className="text-5xl mb-4 block">{s.icon}</span>
                <h3 className="font-display text-xl font-semibold text-foreground mb-1">{s.name}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Footer */}
    <footer className="py-12 px-4 border-t border-border">
      <div className="container mx-auto max-w-6xl text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Trophy className="h-5 w-5 text-primary" />
          <span className="font-display text-lg font-bold text-primary">SportElite</span>
        </div>
        <p className="text-sm text-muted-foreground">© 2026 SportElite. All rights reserved.</p>
      </div>
    </footer>
  </div>
);

export default Index;
