import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import Navbar from '@/components/Navbar';
import GlassCard from '@/components/GlassCard';
import StatCard from '@/components/StatCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';
import { Users, Award, Activity, Clock, Plus, CheckCircle, XCircle, Eye, Bell, Trash2, Edit, UserPlus, BarChart3 } from 'lucide-react';

const ACTIVITY_LOG = [
  { id: '1', action: 'Player John Doe registered for Football', time: '1 hour ago' },
  { id: '2', action: 'Coach Mike posted a training update', time: '2 hours ago' },
  { id: '3', action: 'Payment approved for Jane Smith', time: '4 hours ago' },
  { id: '4', action: 'New coach Coach Raj added', time: '1 day ago' },
  { id: '5', action: 'Player Sam Wilson uploaded payment screenshot', time: '1 day ago' },
];

type Tab = 'dashboard' | 'coaches' | 'players' | 'payments' | 'updates';

const AdminPanel = () => {
  const { user } = useAuth();
  const { players, setPlayers, coaches, setCoaches, updates } = useData();
  const [tab, setTab] = useState<Tab>('dashboard');
  const [showAddCoach, setShowAddCoach] = useState(false);
  const [newCoach, setNewCoach] = useState({ name: '', sport: '', contact: '' });
  const [viewingScreenshot, setViewingScreenshot] = useState<string | null>(null);

  const tabs: { key: Tab; label: string; icon: React.ElementType }[] = [
    { key: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { key: 'coaches', label: 'Coaches', icon: Award },
    { key: 'players', label: 'Players', icon: Users },
    { key: 'payments', label: 'Payments', icon: CheckCircle },
    { key: 'updates', label: 'Daily Updates', icon: Bell },
  ];

  const handleAddCoach = () => {
    if (!newCoach.name || !newCoach.sport || !newCoach.contact) return;
    setCoaches([...coaches, { id: Date.now().toString(), ...newCoach, players: 0 }]);
    setNewCoach({ name: '', sport: '', contact: '' });
    setShowAddCoach(false);
  };

  const handleDeleteCoach = (id: string) => {
    setCoaches(coaches.filter(c => c.id !== id));
  };

  const handlePaymentAction = (playerId: string, action: 'approved' | 'rejected') => {
    setPlayers(players.map(p => p.id === playerId ? { ...p, payment: action } : p));
  };

  const pendingCount = players.filter(p => p.payment === 'pending').length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-10 px-4">
        <div className="container mx-auto max-w-7xl">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-3xl font-display font-bold text-primary gold-glow mb-2">Admin Panel</h1>
            <p className="text-muted-foreground mb-8">Welcome, {user?.name}</p>

            {/* Tabs */}
            <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
              {tabs.map(t => (
                <button key={t.key} onClick={() => setTab(t.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${
                    tab === t.key ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}>
                  <t.icon className="h-4 w-4" />
                  {t.label}
                  {t.key === 'payments' && pendingCount > 0 && (
                    <span className="bg-destructive text-destructive-foreground text-xs px-1.5 py-0.5 rounded-full">{pendingCount}</span>
                  )}
                </button>
              ))}
            </div>

            {tab === 'dashboard' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <StatCard icon={Users} label="Total Players" value={players.length} />
                  <StatCard icon={Activity} label="Active Sports" value={[...new Set(coaches.map(c => c.sport))].length} />
                  <StatCard icon={Activity} label="Active Sports" value={[...new Set(coaches.map(c => c.sport))].length} />
                  <StatCard icon={Clock} label="Pending Approvals" value={pendingCount} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Daily Updates Feed */}
                  <GlassCard hover={false}>
                    <div className="flex items-center gap-2 mb-4">
                      <Bell className="h-5 w-5 text-primary" />
                      <h3 className="font-display text-lg font-semibold text-foreground">Daily Updates from Coaches</h3>
                    </div>
                    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                      {updates.map(u => (
                        <div key={u.id} className="flex items-start gap-3 py-3 border-b border-border last:border-0">
                          <div className={`p-2 rounded-lg ${
                            u.type === 'alert' ? 'bg-destructive/10' :
                            u.type === 'schedule' ? 'bg-primary/10' :
                            u.type === 'report' ? 'bg-green-500/10' :
                            'bg-accent'
                          }`}>
                            <Activity className={`h-4 w-4 ${
                              u.type === 'alert' ? 'text-destructive' : 'text-primary'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs font-medium text-primary">{u.coach}</p>
                            <p className="text-sm text-foreground">{u.message}</p>
                            <p className="text-xs text-muted-foreground mt-1">{u.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* Activity Log */}
                  <GlassCard hover={false}>
                    <div className="flex items-center gap-2 mb-4">
                      <Activity className="h-5 w-5 text-primary" />
                      <h3 className="font-display text-lg font-semibold text-foreground">Activity Log</h3>
                    </div>
                    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                      {ACTIVITY_LOG.map(a => (
                        <div key={a.id} className="flex items-start gap-3 py-3 border-b border-border last:border-0">
                          <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <div>
                            <p className="text-sm text-foreground">{a.action}</p>
                            <p className="text-xs text-muted-foreground">{a.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                </div>

                {/* Coach Overview */}
                <GlassCard hover={false}>
                  <div className="flex items-center gap-2 mb-4">
                    <Award className="h-5 w-5 text-primary" />
                    <h3 className="font-display text-lg font-semibold text-foreground">Coach Overview</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {coaches.map(c => (
                      <div key={c.id} className="p-4 rounded-lg bg-secondary/50 border border-border">
                        <h4 className="font-semibold text-foreground">{c.name}</h4>
                        <p className="text-sm text-muted-foreground">{c.sport}</p>
                        <div className="flex items-center gap-1 mt-2 text-primary text-sm">
                          <Users className="h-3 w-3" />
                          <span>{c.players} players</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>
            )}

            {tab === 'coaches' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-display font-semibold text-foreground">Manage Coaches</h2>
                  <Button onClick={() => setShowAddCoach(!showAddCoach)} className="bg-primary text-primary-foreground hover:bg-gold-glow">
                    <Plus className="h-4 w-4 mr-1" /> Add Coach
                  </Button>
                </div>
                {showAddCoach && (
                  <GlassCard hover={false}>
                    <h3 className="font-semibold text-foreground mb-3">Add New Coach</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <Input placeholder="Coach Name" value={newCoach.name} onChange={e => setNewCoach({ ...newCoach, name: e.target.value })} className="bg-input border-border" />
                      <Input placeholder="Sport" value={newCoach.sport} onChange={e => setNewCoach({ ...newCoach, sport: e.target.value })} className="bg-input border-border" />
                      <Input placeholder="Contact Email" value={newCoach.contact} onChange={e => setNewCoach({ ...newCoach, contact: e.target.value })} className="bg-input border-border" />
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button onClick={handleAddCoach} className="bg-primary text-primary-foreground hover:bg-gold-glow">
                        <UserPlus className="h-4 w-4 mr-1" /> Save Coach
                      </Button>
                      <Button variant="outline" onClick={() => setShowAddCoach(false)} className="border-border">Cancel</Button>
                    </div>
                  </GlassCard>
                )}
                {coaches.map(c => (
                  <GlassCard key={c.id}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-foreground">{c.name}</h3>
                        <p className="text-sm text-muted-foreground">{c.sport} · {c.contact} · {c.players} players</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-primary/30 text-primary">
                          <Edit className="h-4 w-4 mr-1" /> Edit
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleDeleteCoach(c.id)} className="border-destructive/30 text-destructive">
                          <Trash2 className="h-4 w-4 mr-1" /> Delete
                        </Button>
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            )}

            {tab === 'players' && (
              <div className="space-y-4">
                <h2 className="text-xl font-display font-semibold text-foreground">All Players</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left p-3 text-sm text-muted-foreground font-medium">Name</th>
                        <th className="text-left p-3 text-sm text-muted-foreground font-medium">Sport</th>
                        <th className="text-left p-3 text-sm text-muted-foreground font-medium">Coach</th>
                        <th className="text-left p-3 text-sm text-muted-foreground font-medium">Payment</th>
                        <th className="text-left p-3 text-sm text-muted-foreground font-medium">Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      {players.map(p => (
                        <tr key={p.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                          <td className="p-3 text-sm text-foreground">{p.name}</td>
                          <td className="p-3 text-sm text-foreground">{p.sport}</td>
                          <td className="p-3 text-sm text-foreground">{p.coach}</td>
                          <td className="p-3">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              p.payment === 'approved' ? 'bg-green-500/10 text-green-400' :
                              p.payment === 'rejected' ? 'bg-destructive/10 text-destructive' :
                              'bg-primary/10 text-primary'
                            }`}>{p.payment}</span>
                          </td>
                          <td className="p-3 text-sm text-muted-foreground">{p.joinDate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {tab === 'payments' && (
              <div className="space-y-4">
                <h2 className="text-xl font-display font-semibold text-foreground">Payment Verification</h2>
                {players.filter(p => p.payment === 'pending').length === 0 ? (
                  <GlassCard hover={false}>
                    <div className="text-center py-8">
                      <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-3" />
                      <p className="text-foreground font-medium">All payments verified!</p>
                      <p className="text-sm text-muted-foreground">No pending approvals</p>
                    </div>
                  </GlassCard>
                ) : (
                  players.filter(p => p.payment === 'pending').map(p => (
                    <GlassCard key={p.id}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <h3 className="font-semibold text-foreground">{p.name}</h3>
                          <p className="text-sm text-muted-foreground">{p.sport} {p.coach && `· ${p.coach}`}</p>
                        </div>
                        <div className="flex gap-2 items-center flex-wrap">
                          <select 
                            onChange={(e) => setPlayers(players.map(player => player.id === p.id ? { ...player, coach: e.target.value } : player))}
                            value={p.coach === 'Pending' ? '' : (p.coach || '')}
                            className="bg-input border-border rounded-md px-2 py-1.5 text-sm text-foreground/80 focus:border-primary border outline-none"
                          >
                            <option value="">Assign Coach</option>
                            {coaches.filter(c => c.sport === p.sport).map(c => (
                              <option key={c.id} value={c.name}>{c.name}</option>
                            ))}
                          </select>
                          <Button size="sm" variant="outline" onClick={() => p.screenshot && setViewingScreenshot(p.screenshot)} className="border-primary/30 text-primary"><Eye className="h-4 w-4 mr-1" /> View Screen</Button>
                          <Button size="sm" onClick={() => handlePaymentAction(p.id, 'approved')} disabled={!p.coach || p.coach === 'Pending'} className="bg-green-600 text-foreground hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed">
                            <CheckCircle className="h-4 w-4 mr-1" /> Approve
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handlePaymentAction(p.id, 'rejected')} className="border-destructive/30 text-destructive">
                            <XCircle className="h-4 w-4 mr-1" /> Reject
                          </Button>
                        </div>
                      </div>
                    </GlassCard>
                  ))
                )}

                {/* Approved/Rejected history */}
                <h3 className="text-lg font-display font-semibold text-foreground mt-6">Payment History</h3>
                {players.filter(p => p.payment !== 'pending').map(p => (
                  <GlassCard key={p.id}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-foreground">{p.name}</h4>
                        <p className="text-sm text-muted-foreground">{p.sport}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        p.payment === 'approved' ? 'bg-green-500/10 text-green-400' : 'bg-destructive/10 text-destructive'
                      }`}>{p.payment}</span>
                    </div>
                  </GlassCard>
                ))}
              </div>
            )}

            {tab === 'updates' && (
              <div className="space-y-4">
                <h2 className="text-xl font-display font-semibold text-foreground">Daily Updates from Coaches</h2>
                <p className="text-sm text-muted-foreground">Monitor all coach announcements and activity</p>
                {updates.map(u => (
                  <GlassCard key={u.id}>
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${
                        u.type === 'alert' ? 'bg-destructive/10' :
                        u.type === 'schedule' ? 'bg-primary/10' :
                        u.type === 'report' ? 'bg-green-500/10' :
                        'bg-accent'
                      }`}>
                        <Activity className={`h-4 w-4 ${u.type === 'alert' ? 'text-destructive' : 'text-primary'}`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-primary">{u.coach}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            u.type === 'alert' ? 'bg-destructive/10 text-destructive' :
                            u.type === 'schedule' ? 'bg-primary/10 text-primary' :
                            u.type === 'report' ? 'bg-green-500/10 text-green-400' :
                            'bg-accent text-accent-foreground'
                          }`}>{u.type}</span>
                        </div>
                        <p className="text-sm text-foreground mt-1">{u.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">{u.time}</p>
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            )}
            
            {/* Screenshot Viewer Modal */}
            {viewingScreenshot && (
              <div 
                className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm p-4" 
                onClick={() => setViewingScreenshot(null)}
              >
                <div 
                  className="bg-card border border-border rounded-xl shadow-2xl overflow-hidden max-w-4xl max-h-[90vh] flex flex-col"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="p-4 flex justify-between items-center border-b border-border bg-secondary/50">
                    <h3 className="font-display font-semibold text-lg text-foreground">Payment Screenshot</h3>
                    <Button variant="ghost" size="icon" onClick={() => setViewingScreenshot(null)} className="h-8 w-8 text-muted-foreground hover:text-foreground">
                      <XCircle className="h-5 w-5" />
                    </Button>
                  </div>
                  <div className="overflow-auto p-4 flex justify-center bg-black/40">
                    {/* Explicitly adding max dimensions to easily fit typical screens */}
                    {viewingScreenshot === '📸' ? (
                      <div className="h-64 flex items-center justify-center text-muted-foreground">Mock Screenshot Unavailable</div>
                    ) : (
                      <img src={viewingScreenshot} alt="Payment Proof" className="max-w-full object-contain rounded-md" style={{ maxHeight: '70vh' }} />
                    )}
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

export default AdminPanel;
