import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import Navbar from '@/components/Navbar';
import GlassCard from '@/components/GlassCard';
import StatCard from '@/components/StatCard';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { motion } from 'framer-motion';
import { Users, UserPlus, Send, Activity, Bell, CreditCard, Trophy, Eye, BarChart3 } from 'lucide-react';

type Tab = 'dashboard' | 'players' | 'updates';

const CoachPanel = () => {
  const { user } = useAuth();
  const { players, updates, setUpdates, coaches } = useData();
  const [tab, setTab] = useState<Tab>('dashboard');
  const [update, setUpdate] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);

  const currentCoach = coaches.find(c => c.contact === user?.email);
  const coachName = currentCoach ? currentCoach.name : (user?.name || 'Coach');

  const coachPlayers = players.filter(p => p.coach === coachName);

  const postUpdate = () => {
    if (!update.trim()) return;
    setUpdates([{ id: Date.now().toString(), coach: coachName, message: update, time: 'Just now', type: 'announcement' }, ...updates]);
    setUpdate('');
  };

  const tabs: { key: Tab; label: string; icon: React.ElementType }[] = [
    { key: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { key: 'players', label: 'Players', icon: Users },
    { key: 'updates', label: 'Updates', icon: Bell },
  ];

  const approvedCount = coachPlayers.filter(p => p.payment === 'approved').length;
  const pendingCount = coachPlayers.filter(p => p.payment === 'pending').length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-10 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-3xl font-display font-bold text-primary gold-glow mb-2">Coach Panel</h1>
            <div className="mb-8">
              <p className="text-xl text-foreground font-semibold">Welcome, {coachName}</p>
              {currentCoach && (
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full">{currentCoach.sport} Coach</span>
                  <span>{currentCoach.contact}</span>
                </div>
              )}
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
              {tabs.map(t => (
                <button key={t.key} onClick={() => setTab(t.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${
                    tab === t.key ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}>
                  <t.icon className="h-4 w-4" />
                  {t.label}
                </button>
              ))}
            </div>

            {tab === 'dashboard' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCard icon={Users} label="Total Players" value={coachPlayers.length} />
                  <StatCard icon={UserPlus} label="New Joins" value={pendingCount} />
                  <StatCard icon={Activity} label="Updates Posted" value={updates.filter(u => u.coach === coachName).length} />
                  <StatCard icon={CreditCard} label="Pending Payments" value={pendingCount} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Player Overview */}
                  <GlassCard hover={false}>
                    <div className="flex items-center gap-2 mb-4">
                      <Users className="h-5 w-5 text-primary" />
                      <h3 className="font-display text-lg font-semibold text-foreground">Player Overview</h3>
                    </div>
                    <div className="space-y-3 max-h-[400px] overflow-y-auto">
                      {coachPlayers.map(p => (
                        <div key={p.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                          <div>
                            <p className="text-sm font-medium text-foreground">{p.name}</p>
                            <p className="text-xs text-muted-foreground">Joined {p.joinDate}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">{p.attendance}</span>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${
                              p.payment === 'approved' ? 'bg-green-500/10 text-green-400' : 'bg-primary/10 text-primary'
                            }`}>{p.payment}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* Recent Updates */}
                  <GlassCard hover={false}>
                    <div className="flex items-center gap-2 mb-4">
                      <Bell className="h-5 w-5 text-primary" />
                      <h3 className="font-display text-lg font-semibold text-foreground">Recent Updates</h3>
                    </div>
                    <div className="space-y-3 max-h-[400px] overflow-y-auto">
                      {updates.filter(u => u.coach === coachName).slice(0, 4).map(u => (
                        <div key={u.id} className="flex items-start gap-3 py-2 border-b border-border last:border-0">
                          <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <div>
                            <p className="text-sm text-foreground">{u.message}</p>
                            <p className="text-xs text-muted-foreground">{u.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                </div>
              </div>
            )}

            {tab === 'players' && (
              <div className="space-y-4">
                <h2 className="text-xl font-display font-semibold text-foreground">Assigned Players</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {coachPlayers.map(p => (
                    <GlassCard key={p.id}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-foreground">{p.name}</h3>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${
                              p.payment === 'approved' ? 'bg-green-500/10 text-green-400' : 'bg-primary/10 text-primary'
                            }`}>{p.payment}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{p.sport} · Joined {p.joinDate}</p>
                          
                          {selectedPlayer === p.id && (
                            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-3 space-y-2 border-t border-border pt-3">
                              <div className="flex items-center gap-2 text-sm">
                                <span className="text-muted-foreground">Email:</span>
                                <span className="text-foreground">{p.email}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <span className="text-muted-foreground">Phone:</span>
                                <span className="text-foreground">{p.phone}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <span className="text-muted-foreground">Attendance:</span>
                                <span className="text-primary font-medium">{p.attendance}</span>
                              </div>
                            </motion.div>
                          )}
                        </div>
                        <Button size="sm" variant="outline" className="border-primary/30 text-primary"
                          onClick={() => setSelectedPlayer(selectedPlayer === p.id ? null : p.id)}>
                          <Eye className="h-4 w-4 mr-1" /> {selectedPlayer === p.id ? 'Hide' : 'Details'}
                        </Button>
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>
            )}

            {tab === 'updates' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-display font-semibold text-foreground mb-4">Post Update to Players</h2>
                  <GlassCard hover={false}>
                    <Textarea
                      value={update}
                      onChange={e => setUpdate(e.target.value)}
                      placeholder="e.g. Practice at 6 AM tomorrow, Tournament next week..."
                      className="bg-input border-border mb-3 min-h-[100px]"
                    />
                    <Button onClick={postUpdate} className="bg-primary text-primary-foreground hover:bg-gold-glow">
                      <Send className="h-4 w-4 mr-2" /> Post Update
                    </Button>
                  </GlassCard>
                </div>

                <div>
                  <h3 className="text-lg font-display font-semibold text-foreground mb-4">All Posted Updates</h3>
                  <div className="space-y-3">
                    {updates.filter(u => u.coach === coachName).map(u => (
                      <GlassCard key={u.id}>
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Activity className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm text-foreground">{u.message}</p>
                            <p className="text-xs text-muted-foreground mt-2">{u.time}</p>
                          </div>
                        </div>
                      </GlassCard>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CoachPanel;
