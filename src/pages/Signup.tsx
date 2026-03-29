import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Navbar from '@/components/Navbar';
import GlassCard from '@/components/GlassCard';
import { motion } from 'framer-motion';
import { Trophy, Upload, CheckCircle } from 'lucide-react';

const SPORTS = ['Football', 'Basketball', 'Cricket', 'Tennis', 'Swimming', 'Athletics'];

const Signup = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', sport: '', preferredTime: '' });
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { signup } = useAuth();
  const { addPlayer } = useData();
  const navigate = useNavigate();

  const update = (key: string, val: string) => setForm(f => ({ ...f, [key]: val }));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setScreenshot(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      setScreenshot(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = () => {
    signup(form.name, form.email, form.phone, form.password, 'player', form.sport, form.preferredTime);
    addPlayer({ name: form.name, email: form.email, phone: form.phone, sport: form.sport, screenshot: preview });
    setSubmitted(true);
    setTimeout(() => navigate('/player'), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="min-h-screen flex items-center justify-center px-4 pt-20 pb-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg">
          <div className="text-center mb-8">
            <Trophy className="h-12 w-12 text-primary mx-auto mb-4" />
            <h1 className="text-3xl font-display font-bold text-primary gold-glow">Player Registration</h1>
            <div className="flex justify-center gap-2 mt-4">
              {[1, 2, 3].map(s => (
                <div key={s} className={`h-2 w-12 rounded-full transition-all ${step >= s ? 'bg-primary' : 'bg-muted'}`} />
              ))}
            </div>
          </div>

          <GlassCard hover={false}>
            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle className="h-16 w-16 text-primary mx-auto mb-4" />
                <h2 className="text-xl font-display font-bold text-primary mb-2">Registration Complete!</h2>
                <p className="text-muted-foreground">Payment pending approval. Redirecting...</p>
              </div>
            ) : step === 1 ? (
              <div className="space-y-4">
                <div><Label className="text-foreground/80">Name</Label><Input value={form.name} onChange={e => update('name', e.target.value)} placeholder="Full name" className="bg-input border-border mt-1" /></div>
                <div><Label className="text-foreground/80">Email</Label><Input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com" className="bg-input border-border mt-1" /></div>
                <div><Label className="text-foreground/80">Phone</Label><Input value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+91 XXXXX XXXXX" className="bg-input border-border mt-1" /></div>
                <div><Label className="text-foreground/80">Password</Label><Input type="password" value={form.password} onChange={e => update('password', e.target.value)} placeholder="••••••••" className="bg-input border-border mt-1" /></div>
                <Button onClick={() => setStep(2)} disabled={!form.name || !form.email || !form.password} className="w-full bg-primary text-primary-foreground hover:bg-gold-glow py-5">Next: Select Sport</Button>
              </div>
            ) : step === 2 ? (
              <div className="space-y-4">
                <Label className="text-foreground/80">Select Sport</Label>
                <div className="grid grid-cols-2 gap-3">
                  {SPORTS.map(s => (
                    <button key={s} type="button" onClick={() => update('sport', s)}
                      className={`p-3 rounded-lg border text-center transition-all ${form.sport === s ? 'border-primary bg-primary/10' : 'border-border bg-secondary/50 hover:border-primary/30'}`}>
                      <span className={`text-sm font-medium ${form.sport === s ? 'text-primary' : 'text-foreground/70'}`}>{s}</span>
                    </button>
                  ))}
                </div>
                <Label className="text-foreground/80 mt-4 block">Preferred Time</Label>
                <select value={form.preferredTime} onChange={e => update('preferredTime', e.target.value)}
                  className="w-full rounded-lg border border-border bg-input p-3 text-foreground/80 text-sm">
                  <option value="">Choose preferred time</option>
                  <option value="Morning (6 AM - 10 AM)">Morning (6 AM - 10 AM)</option>
                  <option value="Evening (4 PM - 8 PM)">Evening (4 PM - 8 PM)</option>
                </select>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(1)} className="flex-1 border-border">Back</Button>
                  <Button onClick={() => setStep(3)} disabled={!form.sport || !form.preferredTime} className="flex-1 bg-primary text-primary-foreground hover:bg-gold-glow">Next: Payment</Button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center p-6 glass rounded-lg">
                  <p className="text-primary font-display text-lg font-bold mb-2">Payment Details</p>
                  <p className="text-muted-foreground text-sm mb-4">Complete payment via UPI and upload screenshot</p>
                  <div className="bg-muted/50 rounded-lg p-4 inline-block">
                    <p className="text-foreground text-sm font-mono">UPI: sportelite@upi</p>
                    <p className="text-primary font-bold text-2xl mt-1">₹2,999</p>
                  </div>
                </div>

                <div
                  onDragOver={e => e.preventDefault()}
                  onDrop={handleDrop}
                  className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => document.getElementById('file-upload')?.click()}
                >
                  {preview ? (
                    <img src={preview} alt="Payment screenshot" className="max-h-48 mx-auto rounded-lg" />
                  ) : (
                    <>
                      <Upload className="h-10 w-10 text-primary/50 mx-auto mb-3" />
                      <p className="text-foreground/70 text-sm">Drag & drop or click to upload payment screenshot</p>
                    </>
                  )}
                  <input id="file-upload" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(2)} className="flex-1 border-border">Back</Button>
                  <Button onClick={handleSubmit} disabled={!screenshot} className="flex-1 bg-primary text-primary-foreground hover:bg-gold-glow">Submit Registration</Button>
                </div>
              </div>
            )}
            {!submitted && step === 1 && (
              <p className="text-center text-sm text-muted-foreground mt-4">
                Already registered? <Link to="/login" className="text-primary hover:underline">Login</Link>
              </p>
            )}
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;
