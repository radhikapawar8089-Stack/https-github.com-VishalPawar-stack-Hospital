import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Doctor } from '../types';
import { mockDoctors } from '../lib/mockData';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardFooter } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Search, Star, Clock, Calendar as CalendarIcon, MapPin, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import AppointmentForm from '../components/AppointmentForm';

export default function Doctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'doctors'));
        if (querySnapshot.empty) {
          // If Firestore is empty, use mock data
          setDoctors(mockDoctors);
        } else {
          const docsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Doctor));
          setDoctors(docsData);
        }
      } catch (error) {
        console.error("Error fetching doctors:", error);
        setDoctors(mockDoctors);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const filteredDoctors = doctors.filter(doctor => 
    doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doctor.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBookClick = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsBookingOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 space-y-12 bg-slate-50 min-h-screen">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-slate-100 pb-12">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100">
            Professional Network
          </div>
          <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">Find Your <span className="text-emerald-600 italic">Specialist.</span></h1>
          <p className="text-slate-500 max-w-xl font-medium italic">Consult with our elite team of caregivers and board-certified experts.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-4">
          <div className="relative flex-grow lg:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
            <Input 
              placeholder="Search by name or clinical specialty..." 
              className="pl-11 h-14 border-slate-200 bg-white rounded-2xl focus:ring-emerald-500 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" className="h-14 px-6 border-slate-200 bg-white rounded-2xl text-slate-600 font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-slate-50">
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filters</span>
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="h-[500px] bg-slate-100 animate-pulse rounded-[2.5rem]" />
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredDoctors.map((doctor) => (
            <motion.div
              key={doctor.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm hover:shadow-2xl transition-all hover:-translate-y-2 group">
                <div className="h-72 relative overflow-hidden">
                  <img 
                    src={doctor.imageUrl} 
                    alt={doctor.name} 
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-6 left-6 bg-white/95 px-4 py-2 rounded-2xl flex items-center gap-2 shadow-xl border border-slate-50">
                    <Star className="h-4 w-4 text-emerald-500 fill-emerald-500" />
                    <span className="font-black text-xs text-slate-800">{doctor.rating} Rating</span>
                  </div>
                  <div className="absolute bottom-6 right-6 px-4 py-2 bg-emerald-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl">
                    {doctor.specialty}
                  </div>
                </div>
                
                <div className="p-8 space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors tracking-tight">{doctor.name}</h3>
                    <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                      <MapPin className="h-3 w-3" />
                      <span>{doctor.department} Department</span>
                    </div>
                  </div>
                  
                  <p className="text-slate-500 text-sm font-medium leading-relaxed italic line-clamp-3">"{doctor.bio}"</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expertise</span>
                      <span className="text-sm font-bold text-slate-800">{doctor.experience} Years</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Availability</span>
                      <span className="text-sm font-bold text-emerald-600">Next: Tomorrow</span>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full bg-slate-900 hover:bg-emerald-600 text-white h-14 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-slate-100"
                    onClick={() => handleBookClick(doctor)}
                  >
                    Request Consultation
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {filteredDoctors.length === 0 && !loading && (
        <div className="text-center py-24 bg-slate-100/50 rounded-[3rem] border-2 border-dashed border-slate-200">
          <div className="bg-white w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-sm">
            <Search className="h-10 w-10 text-slate-200" />
          </div>
          <h3 className="text-2xl font-extrabold text-slate-800">Clinical search returned no results</h3>
          <p className="text-slate-400 text-sm font-medium italic mt-2">Adjust your specialty filters or broaden your name search.</p>
          <Button variant="link" className="text-emerald-600 font-black text-xs uppercase tracking-widest mt-8" onClick={() => setSearchQuery('')}>Reset Parameters</Button>
        </div>
      )}

      {selectedDoctor && (
        <AppointmentForm 
          doctor={selectedDoctor} 
          isOpen={isBookingOpen} 
          onClose={() => setIsBookingOpen(false)} 
        />
      )}
    </div>
  );
}
