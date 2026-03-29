import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import Navbar from '@/components/Navbar';
import GlassCard from '@/components/GlassCard';
import { motion } from 'framer-motion';
import { User, Trophy, CreditCard, Bell, Activity, CheckCircle, Clock } from 'lucide-react';

const PlayerDashboard = () => {
  const { user } = useAuth();
  const { players, updates } = useData();
  
  const currentPlayer = players.find(p => p.email === user?.email) || players[0]; // fallback to first player if email fails to match in this prototype
  
  const coachUpdates = updates.filter(u => u.coach === currentPlayer?.coach);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary gold-glow mb-4">Player Dashboard</h1>
            <p className="text-lg text-muted-foreground mb-10">Welcome back, {user?.name}</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
              {/* Premium Profile Card */}
              <GlassCard className="lg:col-span-1 border-primary/20 bg-gradient-to-br from-secondary/80 to-background shadow-[0_8px_32px_hsl(51_100%_50%/0.05)] overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Trophy className="w-32 h-32" />
                </div>
                <div className="text-center relative z-10 pb-4">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-primary/40 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/20 p-1">
                    <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                      <User className="h-10 w-10 text-primary" />
                    </div>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-foreground">{user?.name}</h2>
                  <p className="text-sm text-foreground/70">{user?.email}</p>
                  
                  <div className="mt-8 space-y-4 text-left bg-background/50 rounded-xl p-5 border border-border">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-md"><Trophy className="h-4 w-4 text-primary" /></div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Sport</p>
                        <p className="text-sm font-semibold">{currentPlayer?.sport || 'N/A'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-md"><User className="h-4 w-4 text-primary" /></div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Assigned Coach</p>
                        <p className="text-sm font-semibold">{currentPlayer?.coach || 'Pending Assignment'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>

              {/* Status and Activity */}
              <div className="lg:col-span-2 space-y-8">
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                  <GlassCard className="border-l-4 border-l-primary bg-secondary/30">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <CreditCard className="h-6 w-6 text-primary" />
                        <h3 className="font-display text-xl font-semibold">Registration Status</h3>
                      </div>
                      {currentPlayer?.payment === 'approved' ? (
                        <span className="px-4 py-1.5 rounded-full bg-green-500/20 text-green-400 text-sm font-semibold flex items-center gap-2 border border-green-500/30 shadow-[0_0_10px_rgba(34,197,94,0.2)]">
                          <CheckCircle className="h-4 w-4" /> Active Member
                        </span>
                      ) : currentPlayer?.payment === 'rejected' ? (
                        <span className="px-4 py-1.5 rounded-full bg-destructive/20 text-destructive text-sm font-semibold border border-destructive/30">
                          Registration Rejected
                        </span>
                      ) : (
                        <span className="px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-semibold flex items-center gap-2 border border-primary/30 animate-pulse">
                          <Clock className="h-4 w-4" /> Pending Approval
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground border-t border-border pt-4 mt-2">
                      {currentPlayer?.payment === 'approved' 
                        ? 'Your registration is complete and your coach has been assigned. You are ready to start training!'
                        : 'Your payment and details are currently under review by our administration. We will assign your coach shortly.'}
                    </p>
                  </GlassCard>
                </motion.div>

                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                  <GlassCard>
                    <div className="flex items-center gap-3 mb-6">
                      <Activity className="h-6 w-6 text-primary" />
                      <h3 className="font-display text-xl font-semibold">Recent Activity</h3>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 text-sm text-foreground">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary"><CheckCircle className="w-4 h-4" /></div>
                        <p>Account created securely</p>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-foreground">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary"><CheckCircle className="w-4 h-4" /></div>
                        <p>Payment information submitted</p>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-foreground">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentPlayer?.payment === 'approved' ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'}`}>
                          {currentPlayer?.payment === 'approved' ? <CheckCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                        </div>
                        <p className={currentPlayer?.payment === 'approved' ? 'text-foreground' : 'text-muted-foreground'}>
                          Admin verification & coach assignment
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              </div>
            </div>

            {/* Coach Updates Section */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <div className="flex items-center gap-3 mb-6">
                <Bell className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-display font-semibold transition-colors">Important Coach Updates</h2>
              </div>
              
              {!currentPlayer?.coach || currentPlayer?.coach === 'Pending' ? (
                <GlassCard className="text-center py-12 border-dashed border-2 border-border">
                  <p className="text-muted-foreground text-lg">You must be assigned to a coach before receiving updates.</p>
                </GlassCard>
              ) : coachUpdates.length === 0 ? (
                <GlassCard className="text-center py-12">
                  <p className="text-muted-foreground text-lg">No updates from {currentPlayer.coach} yet.</p>
                </GlassCard>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {coachUpdates.map((u, i) => (
                    <motion.div key={u.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}>
                      <GlassCard className="h-full flex flex-col hover:-translate-y-1 transition-transform duration-300">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_5px_hsl(51_100%_50%)] animate-pulse" />
                          <span className="text-xs uppercase tracking-wider text-primary font-semibold">{u.type || 'Announcement'}</span>
                        </div>
                        <p className="text-foreground text-lg md:text-base flex-1 mb-4 leading-relaxed">{u.message}</p>
                        <p className="text-xs text-muted-foreground font-mono">{u.time}</p>
                      </GlassCard>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PlayerDashboard;
