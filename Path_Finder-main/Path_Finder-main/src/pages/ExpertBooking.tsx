import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Calendar, Clock, Video, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp, ExpertBooking as ExpertBookingType } from '@/context/AppContext';
import DashboardLayout from '@/components/DashboardLayout';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const EXPERT_TYPES = [
  { value: 'Engineer', icon: '⚙️' },
  { value: 'Doctor', icon: '🩺' },
  { value: 'Lawyer', icon: '⚖️' },
  { value: 'Liberal Arts Professional', icon: '🎨' },
];

const TIME_SLOTS = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

export default function ExpertBooking() {
  const navigate = useNavigate();
  const { user, bookings, addBooking } = useApp();
  const [expertType, setExpertType] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');

  if (!user) { navigate('/register'); return null; }

  const handleBook = () => {
    if (!expertType || !date || !timeSlot) { toast.error('Please fill all fields'); return; }
    const booking: ExpertBookingType = {
      id: crypto.randomUUID(),
      expertType,
      date,
      timeSlot,
      meetLink: `https://meet.google.com/abc-${Math.random().toString(36).slice(2, 8)}`,
      status: 'confirmed',
    };
    addBooking(booking);
    toast.success('Meeting booked successfully!');
    setExpertType('');
    setDate('');
    setTimeSlot('');
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-6 flex items-center gap-3">
            <Users className="h-8 w-8 text-primary" />
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">Book Career Expert</h1>
              <p className="text-sm text-muted-foreground">Schedule a meeting with a professional</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Booking form */}
            <div className="glass-card glow-border p-6">
              <h3 className="mb-4 font-display text-lg font-semibold text-foreground">New Booking</h3>

              <div className="mb-4">
                <p className="mb-2 text-sm font-medium text-foreground">Select Expert Type</p>
                <div className="grid grid-cols-2 gap-2">
                  {EXPERT_TYPES.map(e => (
                    <button
                      key={e.value}
                      onClick={() => setExpertType(e.value)}
                      className={cn(
                        'glass-card p-3 text-left text-sm transition-all',
                        expertType === e.value ? 'border-primary/50 bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-secondary'
                      )}
                    >
                      <span className="mr-2">{e.icon}</span>{e.value}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <p className="mb-2 text-sm font-medium text-foreground"><Calendar className="mr-1 inline h-4 w-4" />Date</p>
                <input
                  type="date"
                  value={date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={e => setDate(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background"
                />
              </div>

              <div className="mb-4">
                <p className="mb-2 text-sm font-medium text-foreground"><Clock className="mr-1 inline h-4 w-4" />Time Slot</p>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map(slot => (
                    <button
                      key={slot}
                      onClick={() => setTimeSlot(slot)}
                      className={cn(
                        'rounded-lg border px-3 py-2 text-xs transition-all',
                        timeSlot === slot ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:bg-secondary'
                      )}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <Button className="w-full gap-2" onClick={handleBook}>
                <Video className="h-4 w-4" /> Book Meeting
              </Button>
            </div>

            {/* Existing bookings */}
            <div className="glass-card p-6">
              <h3 className="mb-4 font-display text-lg font-semibold text-foreground">Your Bookings</h3>
              {bookings.length === 0 ? (
                <p className="text-sm text-muted-foreground">No bookings yet</p>
              ) : (
                <div className="space-y-3">
                  {bookings.map(b => (
                    <div key={b.id} className="glass-card p-4">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-foreground">{b.expertType}</span>
                        <CheckCircle className="h-4 w-4 text-success" />
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{b.date} at {b.timeSlot}</p>
                      <a href={b.meetLink} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline">
                        <Video className="h-3 w-3" /> {b.meetLink}
                      </a>
                    </div>
                  ))
                  }
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
