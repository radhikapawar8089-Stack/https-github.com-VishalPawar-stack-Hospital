import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db, OperationType, handleFirestoreError } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Doctor } from '../types';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { format } from 'date-fns';
import { CalendarIcon, Clock, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { toast } from 'sonner';

interface AppointmentFormProps {
  doctor: Doctor;
  isOpen: boolean;
  onClose: () => void;
}

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
];

export default function AppointmentForm({ doctor, isOpen, onClose }: AppointmentFormProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState<string>('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to book an appointment');
      navigate('/login');
      return;
    }

    if (!date || !time) {
      toast.error('Please select a date and time');
      return;
    }

    setSubmitting(true);
    const path = 'appointments';
    try {
      const appointmentData = {
        id: crypto.randomUUID(),
        patientId: user.uid,
        doctorId: doctor.id,
        doctorName: doctor.name,
        specialty: doctor.specialty,
        date: format(date, 'yyyy-MM-dd'),
        time: time,
        status: 'pending',
        reason: reason,
        createdAt: serverTimestamp()
      };

      await addDoc(collection(db, path), appointmentData);
      
      toast.success('Appointment booked successfully!');
      onClose();
      navigate('/dashboard');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[480px] p-0 overflow-hidden rounded-[2.5rem] border-none shadow-2xl">
        <div className="bg-emerald-700 p-10 text-white relative h-36 flex items-center">
          <div className="relative z-10 space-y-1">
            <DialogTitle className="text-3xl font-extrabold tracking-tight">Quick Booking</DialogTitle>
            <DialogDescription className="text-emerald-100 text-sm font-medium italic">
              Consultation with <span className="text-white font-bold">{doctor.name}</span>
            </DialogDescription>
          </div>
          <div className="absolute top-0 right-0 w-32 h-full bg-emerald-600/30 skew-x-12 transform origin-top-right -z-0" />
          <div className="absolute bottom-6 right-10 text-[10px] uppercase font-black tracking-[0.2em] opacity-40">Step 1 of 2</div>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-8 bg-white">
          <div className="space-y-6">
            <div className="space-y-3">
              <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Select Clinical Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-bold border-slate-100 bg-slate-50 h-14 rounded-2xl transition-all focus:ring-emerald-500",
                      !date && "text-slate-400"
                    )}
                  >
                    <CalendarIcon className="mr-3 h-5 w-5 text-emerald-600" />
                    {date ? format(date, "MMMM dd, yyyy") : <span>Choose preferred date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 rounded-3xl overflow-hidden shadow-2xl border-slate-100" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                    disabled={(date) => date < new Date() || date.getDay() === 0}
                    className="p-4"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-3">
              <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Preferred Time Slot</Label>
              <Select onValueChange={setTime} value={time}>
                <SelectTrigger className="border-slate-100 bg-slate-50 h-14 rounded-2xl font-bold transition-all focus:ring-emerald-500">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-emerald-600" />
                    <SelectValue placeholder="Select from available slots" />
                  </div>
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-slate-100 shadow-xl">
                  {timeSlots.map((slot) => (
                    <SelectItem key={slot} value={slot} className="rounded-xl font-bold py-3">{slot}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label htmlFor="reason" className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Medical Reason (Optional)</Label>
              <Textarea 
                id="reason" 
                placeholder="Briefly state your primary health concern..." 
                className="border-slate-100 bg-slate-50 rounded-2xl min-h-[120px] focus:ring-emerald-500 p-5 font-medium italic"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex gap-4 pt-4">
            <Button 
              type="submit" 
              className="w-full bg-slate-900 hover:bg-emerald-600 text-white h-14 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-slate-200" 
              disabled={submitting}
            >
              {submitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Finalizing...</> : 'Confirm Appointment'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>

  );
}
