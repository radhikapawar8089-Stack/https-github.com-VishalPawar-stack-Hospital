import React, { useState, useEffect } from 'react';
import { collection, query, getDocs, doc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from '../lib/firebase';
import { Doctor, Appointment, UserProfile, Department } from '../types';
import { mockDoctors, mockDepartments } from '../lib/mockData';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { 
  Users, 
  UserCog, 
  CalendarCheck, 
  Settings, 
  Plus, 
  Trash2, 
  Database, 
  Check, 
  X,
  Stethoscope,
  LayoutDashboard
} from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';

export default function Admin() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'appointments' | 'doctors' | 'patients'>('appointments');

  const fetchData = async () => {
    setLoading(true);
    try {
      const docsSnap = await getDocs(collection(db, 'doctors'));
      const appsSnap = await getDocs(collection(db, 'appointments'));
      const usersSnap = await getDocs(collection(db, 'users'));

      setDoctors(docsSnap.docs.map(d => ({ id: d.id, ...d.data() } as Doctor)));
      setAppointments(appsSnap.docs.map(d => ({ id: d.id, ...d.data() } as Appointment)));
      setPatients(usersSnap.docs.map(d => ({ uid: d.id, ...d.data() } as UserProfile)));
    } catch (error) {
      console.error("Admin fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSeedData = async () => {
    setLoading(true);
    try {
      // Seed Departments
      for (const dept of mockDepartments) {
        await setDoc(doc(db, 'departments', dept.id), dept);
      }
      // Seed Doctors
      for (const doctor of mockDoctors) {
        await setDoc(doc(db, 'doctors', doctor.id), doctor);
      }
      toast.success('Database seeded with mock data!');
      fetchData();
    } catch (error) {
      toast.error('Failed to seed database');
    } finally {
      setLoading(false);
    }
  };

  const updateAppointmentStatus = async (id: string, status: string) => {
    try {
      await updateDoc(doc(db, 'appointments', id), { status });
      setAppointments(prev => prev.map(app => app.id === id ? { ...app, status: status as any } : app));
      toast.success(`Appointment marked as ${status}`);
    } catch (error) {
      toast.error('Failed to update appointment');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-8 rounded-[2rem] shadow-sm border border-emerald-50">
        <div className="flex items-center gap-4">
          <div className="bg-emerald-600 p-3 rounded-2xl">
            <LayoutDashboard className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Admin Control Panel</h1>
            <p className="text-gray-500 font-medium">Manage your hospital operations and medical staff.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="border-emerald-200 text-emerald-700" onClick={handleSeedData}>
            <Database className="mr-2 h-4 w-4" /> Seed Initial Data
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700 shadow-md">
            <Plus className="mr-2 h-4 w-4" /> Add Doctor
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar Nav */}
        <div className="space-y-2">
          {[
            { id: 'appointments', label: 'Appointments', icon: CalendarCheck, count: appointments.length },
            { id: 'doctors', label: 'Doctors', icon: Stethoscope, count: doctors.length },
            { id: 'patients', label: 'Patients', icon: Users, count: patients.length },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${
                activeTab === item.id 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' 
                : 'bg-white text-gray-600 hover:bg-emerald-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className="h-5 w-5" />
                <span className="font-bold">{item.label}</span>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${activeTab === item.id ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                {item.count}
              </span>
            </button>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="md:col-span-3">
          <Card className="border-emerald-50 shadow-sm rounded-[2rem] overflow-hidden">
            <CardHeader className="bg-emerald-50/50 border-b border-emerald-50">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                Manage {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {loading ? (
                <div className="p-12 text-center text-gray-400">Loading data...</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50/50">
                      {activeTab === 'appointments' && (
                        <>
                          <TableHead className="font-bold">Patient</TableHead>
                          <TableHead className="font-bold">Doctor</TableHead>
                          <TableHead className="font-bold">Date & Time</TableHead>
                          <TableHead className="font-bold">Status</TableHead>
                          <TableHead className="text-right font-bold">Actions</TableHead>
                        </>
                      )}
                      {activeTab === 'doctors' && (
                        <>
                          <TableHead className="font-bold">Doctor Name</TableHead>
                          <TableHead className="font-bold">Specialty</TableHead>
                          <TableHead className="font-bold">Experience</TableHead>
                          <TableHead className="font-bold">Rating</TableHead>
                          <TableHead className="text-right font-bold">Actions</TableHead>
                        </>
                      )}
                      {activeTab === 'patients' && (
                        <>
                          <TableHead className="font-bold">Patient Name</TableHead>
                          <TableHead className="font-bold">Email</TableHead>
                          <TableHead className="font-bold">Joined</TableHead>
                          <TableHead className="text-right font-bold">Actions</TableHead>
                        </>
                      )}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {activeTab === 'appointments' && appointments.map((app) => (
                      <TableRow key={app.id}>
                        <TableCell className="font-medium">Patient ID: {app.patientId.slice(0, 8)}...</TableCell>
                        <TableCell>{app.doctorName}</TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span>{app.date}</span>
                            <span className="text-xs text-gray-400">{app.time}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className="capitalize font-bold border-none" variant={app.status === 'confirmed' ? 'default' : 'secondary'}>
                            {app.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            {app.status === 'pending' && (
                              <Button size="icon" variant="ghost" className="text-emerald-600 h-8 w-8" onClick={() => updateAppointmentStatus(app.id, 'confirmed')}>
                                <Check className="h-4 w-4" />
                              </Button>
                            )}
                            <Button size="icon" variant="ghost" className="text-red-500 h-8 w-8">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {activeTab === 'doctors' && doctors.map((doc) => (
                      <TableRow key={doc.id}>
                        <TableCell className="font-medium">{doc.name}</TableCell>
                        <TableCell>{doc.specialty}</TableCell>
                        <TableCell>{doc.experience} Years</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 font-bold text-yellow-600">
                             {doc.rating} ★
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button size="icon" variant="ghost" className="text-red-500 h-8 w-8">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                    {activeTab === 'patients' && patients.map((patient) => (
                      <TableRow key={patient.uid}>
                        <TableCell className="font-medium">{patient.displayName}</TableCell>
                        <TableCell>{patient.email}</TableCell>
                        <TableCell>{format(new Date(patient.createdAt), 'PP')}</TableCell>
                        <TableCell className="text-right">
                          <Button size="icon" variant="ghost" className="text-emerald-600 h-8 w-8">
                            <UserCog className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
