import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Navbar from '@/components/Navbar';
import GlassCard from '@/components/GlassCard';
import { motion } from 'framer-motion';
import { Trophy, Shield, User, Users } from 'lucide-react';

const roles: { value: UserRole; label: string; icon: React.ElementType; desc: string }[] = [
  { value: 'admin', label: 'Admin', icon: Shield, desc: 'Full platform control' },
  { value: 'coach', label: 'Coach', icon: Users, desc: 'Manage your team' },
  { value: 'player', label: 'Player', icon: User, desc: 'Track your journey' },
];

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole | null>(null);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) { setError('Please select a role'); return; }
    if (!email || !password) { setError('Please fill all fields'); return; }

    const success = login(email, password, role);
    if (success) {
      const routes: Record<UserRole, string> = { admin: '/admin', coach: '/coach', player: '/player' };
      navigate(routes[role]);
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="min-h-screen flex items-center justify-center px-4 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <Trophy className="h-12 w-12 text-primary mx-auto mb-4" />
            <h1 className="text-3xl font-display font-bold text-primary gold-glow">Welcome Back</h1>
            <p className="text-muted-foreground mt-2">Sign in to your account</p>
          </div>

          <GlassCard hover={false}>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Role selection */}
              <div>
                <Label className="text-foreground/80 mb-3 block">Select Your Role</Label>
                <div className="grid grid-cols-3 gap-3">
                  {roles.map(r => (
                    <button
                      key={r.value}
                      type="button"
                      onClick={() => { setRole(r.value); setError(''); }}
                      className={`p-3 rounded-lg border text-center transition-all duration-200 ${
                        role === r.value
                          ? 'border-primary bg-primary/10 shadow-[0_0_15px_hsl(51_100%_50%/0.2)]'
                          : 'border-border bg-secondary/50 hover:border-primary/30'
                      }`}
                    >
                      <r.icon className={`h-5 w-5 mx-auto mb-1 ${role === r.value ? 'text-primary' : 'text-muted-foreground'}`} />
                      <span className={`text-xs font-medium ${role === r.value ? 'text-primary' : 'text-foreground/70'}`}>{r.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground/80">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="bg-input border-border focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground/80">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="bg-input border-border focus:border-primary"
                />
              </div>

              {error && <p className="text-destructive text-sm">{error}</p>}

              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-gold-glow py-6 text-lg">
                Sign In
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Don't have an account?{' '}
                <Link to="/signup" className="text-primary hover:underline">Sign Up</Link>
              </p>
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
