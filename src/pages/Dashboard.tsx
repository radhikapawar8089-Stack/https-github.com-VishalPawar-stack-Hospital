import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db, OperationType, handleFirestoreError } from '../lib/firebase';
import { collection, query, where, getDocs, doc, updateDoc, orderBy } from 'firebase/firestore';
import { Appointment, MedicalReport } from '../types';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { ScrollArea } from '../components/ui/scroll-area';
import { 
  Calendar, 
  FileText, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  User, 
  Trash2,
  ExternalLink,
  Plus,
  Upload,
  Loader2,
  Search,
  Activity
} from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { addDoc, serverTimestamp } from 'firebase/firestore';

import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const [reportSubmitting, setReportSubmitting] = useState(false);
  const [newReport, setNewReport] = useState({ title: '', category: '', description: '' });

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetch Appointments
        const appointmentsQuery = query(
          collection(db, 'appointments'),
          where('patientId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );
        const appointmentsSnapshot = await getDocs(appointmentsQuery);
        setAppointments(appointmentsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Appointment)));

        // Fetch Reports
        const reportsQuery = query(
          collection(db, 'reports'),
          where('patientId', '==', user.uid),
          orderBy('date', 'desc')
        );
        const reportsSnapshot = await getDocs(reportsQuery);
        setReports(reportsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MedicalReport)));
      } catch (error) {
        console.error("Dashboard data load error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const handleUploadReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setReportSubmitting(true);
    try {
      const reportData = {
        id: crypto.randomUUID(),
        patientId: user.uid,
        title: newReport.title,
        category: newReport.category,
        description: newReport.description,
        fileUrl: 'https://example.com/reports/' + crypto.randomUUID(), // Simulated upload
        date: new Date().toISOString()
      };
      await addDoc(collection(db, 'reports'), reportData);
      setReports(prev => [reportData as MedicalReport, ...prev]);
      setReportDialogOpen(false);
      setNewReport({ title: '', category: '', description: '' });
      toast.success('Medical report uploaded successfully');
    } catch (error) {
      toast.error('Failed to upload report');
    } finally {
      setReportSubmitting(false);
    }
  };

  const handleCancelAppointment = async (id: string, docId: string) => {
    const path = `appointments/${docId}`;
    try {
      await updateDoc(doc(db, 'appointments', docId), {
        status: 'cancelled',
        reason: 'Cancelled by patient'
      });
      setAppointments(prev => prev.map(app => app.id === id ? { ...app, status: 'cancelled' } : app));
      toast.success('Appointment cancelled');
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    confirmed: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    cancelled: 'bg-red-100 text-red-700 border-red-200',
    completed: 'bg-blue-100 text-blue-700 border-blue-200',
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 space-y-10">
        {/* Header */}
        <section className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Patient Dashboard</h1>
            <p className="text-slate-500 text-sm font-medium italic">Welcome back, <span className="text-emerald-600 font-bold">{profile?.displayName}</span> — ID: {user?.uid?.substring(0, 8).toUpperCase()}</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-xl border-slate-200 h-11 px-6 shadow-sm hover:bg-white transition-all">
              <User className="h-4 w-4 mr-2 text-slate-400" />
              <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Edit Profile</span>
            </Button>
            <Button className="bg-slate-900 text-white hover:bg-emerald-600 rounded-xl h-11 px-8 text-xs font-bold transition-all shadow-lg shadow-slate-200" onClick={() => setReportDialogOpen(true)}>
              <Upload className="mr-2 h-4 w-4" /> Upload Report
            </Button>
          </div>
        </section>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Upcoming', value: appointments.filter(a => a.status === 'confirmed').length, icon: Calendar, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Medical Reports', value: reports.length, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'History', value: appointments.filter(a => a.status === 'completed').length, icon: Activity, color: 'text-purple-600', bg: 'bg-purple-50' },
            { label: 'Pending', value: appointments.filter(a => a.status === 'pending').length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm transition-all hover:shadow-md group">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">{stat.label}</p>
              <div className="flex items-end justify-between">
                <h3 className="text-4xl font-black text-slate-800 tracking-tighter">{stat.value}</h3>
                <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl group-hover:scale-110 transition-transform`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Tabs */}
        <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 md:p-10 shadow-sm flex flex-col min-h-[500px]">
          <Tabs defaultValue="appointments" className="w-full h-full flex flex-col">
            <div className="flex justify-between items-center mb-10 border-b border-slate-50 pb-6">
              <TabsList className="bg-slate-100/50 p-1 rounded-2xl border border-slate-100">
                <TabsTrigger value="appointments" className="rounded-xl px-8 py-2.5 text-xs font-bold uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all">
                  Appointments
                </TabsTrigger>
                <TabsTrigger value="reports" className="rounded-xl px-8 py-2.5 text-xs font-bold uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all">
                  Medical Reports
                </TabsTrigger>
              </TabsList>
              <div className="hidden md:flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Connected to Cloud Database</span>
              </div>
            </div>

            <TabsContent value="appointments" className="flex-1 mt-0">
              {loading ? (
                <div className="grid gap-6">
                  {[1,2,3].map(i => <div key={i} className="h-24 bg-slate-50 animate-pulse rounded-2xl" />)}
                </div>
              ) : appointments.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="text-[10px] text-slate-400 uppercase font-black tracking-[0.15em] border-b border-slate-100">
                        <th className="pb-6 px-4">Doctor & Department</th>
                        <th className="pb-6 px-4">Date / Time</th>
                        <th className="pb-6 px-4">Status</th>
                        <th className="pb-6 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {appointments.map((app) => (
                        <tr key={app.id} className="group hover:bg-slate-50/50 transition-colors">
                          <td className="py-8 px-4">
                            <div className="flex flex-col">
                              <span className="font-bold text-slate-800 text-lg leading-tight">{app.doctorName}</span>
                              <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-[0.1em] mt-1">{app.specialty}</span>
                            </div>
                          </td>
                          <td className="py-8 px-4 font-bold text-slate-900">
                            <div className="flex flex-col">
                              <span>{format(new Date(app.date), 'MMMM dd, yyyy')}</span>
                              <span className="text-xs text-slate-400 font-medium">{app.time}</span>
                            </div>
                          </td>
                          <td className="py-8 px-4">
                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                              statusColors[app.status as keyof typeof statusColors] || 'bg-slate-100 text-slate-500'
                            } border-none`}>
                              {app.status}
                            </span>
                          </td>
                          <td className="py-8 px-4 text-right">
                            <div className="flex gap-2 justify-end">
                              {(app.status === 'confirmed' || app.status === 'pending') && (
                                <Button 
                                  variant="ghost" 
                                  className="text-slate-400 hover:text-red-600 font-bold text-[10px] uppercase tracking-widest transition-colors"
                                  onClick={() => handleCancelAppointment(app.id, app.id)}
                                >
                                  Cancel
                                </Button>
                              )}
                              <Button className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold text-[10px] uppercase tracking-widest rounded-lg px-4 h-8 transition-colors">
                                View
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-24 bg-slate-50/50 rounded-[3rem] border-2 border-dashed border-slate-100">
                  <Calendar className="h-16 w-16 text-slate-200 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-slate-800">No appointments scheduled</h3>
                  <p className="text-slate-400 text-sm max-w-xs mx-auto italic mt-2">You haven't booked any medical consultations yet.</p>
                  <Button className="mt-10 bg-slate-900 hover:bg-emerald-600 text-white rounded-2xl px-10 h-14 transition-all font-bold shadow-xl shadow-slate-200" onClick={() => navigate('/doctors')}>
                    Schedule Visit
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="reports" className="flex-1 mt-0">
              {reports.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {reports.map((report) => (
                    <div key={report.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden transition-all hover:shadow-xl hover:border-emerald-100 group">
                      <div className="bg-slate-50 px-8 py-4 border-b border-slate-100 flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                            <FileText className="h-4 w-4 text-emerald-600" />
                          </div>
                          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{report.category}</span>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-slate-100">{format(new Date(report.date), 'MMM dd, yyyy')}</span>
                      </div>
                      <div className="p-8 space-y-6">
                        <div>
                          <h4 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">{report.title}</h4>
                          <p className="text-slate-500 text-sm mt-3 leading-relaxed font-medium italic">{report.description}</p>
                        </div>
                        <Button variant="outline" className="w-full border-slate-100 text-slate-600 font-bold text-[10px] uppercase tracking-widest rounded-xl h-12 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-100 transition-all">
                          <ExternalLink className="mr-2 h-4 w-4" /> Download PDF Report
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-24 bg-slate-50/50 rounded-[3rem] border-2 border-dashed border-slate-100">
                  <FileText className="h-16 w-16 text-slate-200 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-slate-800">No medical reports found</h3>
                  <p className="text-slate-400 text-sm max-w-xs mx-auto italic mt-2">Your clinical results and digital prescriptions will be listed here after your checkups.</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Report Upload Dialog (Enhanced) */}
      <Dialog open={reportDialogOpen} onOpenChange={setReportDialogOpen}>
        <DialogContent className="sm:max-w-[480px] p-0 overflow-hidden rounded-[2rem] border-none shadow-2xl">
          <div className="bg-emerald-700 p-10 text-white relative h-32 flex items-center">
            <div className="relative z-10">
              <DialogTitle className="text-2xl font-bold">Upload Document</DialogTitle>
              <DialogDescription className="text-emerald-100 text-sm italic">Add reports for AI analysis</DialogDescription>
            </div>
            <div className="absolute top-0 right-0 w-32 h-full bg-emerald-600/30 skew-x-12 transform origin-top-right -z-0" />
          </div>
          <form onSubmit={handleUploadReport} className="p-10 space-y-6 bg-white">
            <div className="space-y-2">
              <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Document Title</Label>
              <Input 
                placeholder="e.g. Hematology Panel Jan 2024" 
                className="rounded-xl border-slate-100 bg-slate-50 h-12 focus:ring-emerald-500"
                value={newReport.title}
                onChange={e => setNewReport(prev => ({ ...prev, title: e.target.value }))}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Department</Label>
                <Input 
                  placeholder="e.g. Cardiology" 
                  className="rounded-xl border-slate-100 bg-slate-50 h-12 focus:ring-emerald-500"
                  value={newReport.category}
                  onChange={e => setNewReport(prev => ({ ...prev, category: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Doc Type</Label>
                <div className="h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center px-4 text-xs font-bold text-slate-400">
                  PDF / JPEG
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Brief Notes</Label>
              <Textarea 
                placeholder="Key findings or doctor notes..." 
                className="rounded-xl border-slate-100 bg-slate-50 min-h-[100px] focus:ring-emerald-500"
                value={newReport.description}
                onChange={e => setNewReport(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>
            <div className="pt-4 flex gap-3">
              <Button type="button" variant="ghost" className="flex-1 rounded-xl font-bold uppercase text-[10px] tracking-widest" onClick={() => setReportDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" className="flex-[2] bg-slate-900 hover:bg-emerald-600 rounded-xl h-12 font-bold uppercase text-[10px] tracking-widest transition-all" disabled={reportSubmitting}>
                {reportSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...</> : 'Store Document'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
