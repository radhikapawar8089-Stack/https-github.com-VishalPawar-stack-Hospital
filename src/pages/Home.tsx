import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { 
  Calendar, 
  ShieldCheck, 
  UserRound, 
  Clock, 
  ArrowRight,
  HeartPulse,
  Activity,
  Microscope,
  Phone
} from 'lucide-react';
import { motion } from 'motion/react';
import { mockDepartments } from '../lib/mockData';

const features = [
  {
    title: "Expert Doctors",
    description: "Highly qualified specialists dedicated to your health and wellbeing.",
    icon: <UserRound className="h-6 w-6 text-emerald-600" />
  },
  {
    title: "Modern Technology",
    description: "Equipped with the latest medical technology for accurate diagnosis.",
    icon: <Activity className="h-6 w-6 text-emerald-600" />
  },
  {
    title: "24/7 Support",
    description: "Always here for you, providing emergency care at any time.",
    icon: <Clock className="h-6 w-6 text-emerald-600" />
  },
  {
    title: "Secure Records",
    description: "Your medical history and reports are safe and strictly confidential.",
    icon: <ShieldCheck className="h-6 w-6 text-emerald-600" />
  }
];

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-24 bg-slate-50">
      {/* Hero Section */}
      <section id="hero" className="relative pt-12 md:pt-24 pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            <div className="inline-flex items-center space-x-2 bg-emerald-100/50 text-emerald-800 px-4 py-2 rounded-full font-bold text-[10px] uppercase tracking-widest border border-emerald-100">
              <span className="relative flex h-2 w-2 mr-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Next-generation clinical care
            </div>
            
            <h1 className="text-6xl md:text-7xl font-extralight text-slate-900 leading-[1.05] tracking-tight">
              Your health,<br />
              <span className="font-extrabold text-emerald-600 italic">our priority.</span>
            </h1>
            
            <p className="text-xl text-slate-500 leading-relaxed max-w-lg font-medium italic">
              Experience the future of healthcare with professional caregivers and AI-assisted diagnostics.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-10">
              <Link to="/doctors">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-7 text-lg rounded-2xl shadow-xl shadow-emerald-200 transition-all font-bold">
                  Book Appointment
                </Button>
              </Link>
              <Link to="/departments">
                <Button variant="outline" size="lg" className="border-slate-200 text-slate-700 px-10 py-7 text-lg rounded-2xl hover:bg-white transition-all font-bold">
                  Explore Services
                </Button>
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-emerald-700 rounded-[3rem] p-12 text-white relative overflow-hidden aspect-[4/3] shadow-2xl flex flex-col justify-end">
              <div className="relative z-10 space-y-4">
                <h2 className="text-4xl font-light leading-tight">Expert care,<br/><span className="font-bold">strictly accessible.</span></h2>
                <div className="w-16 h-1 bg-emerald-400/50 rounded-full" />
                <p className="text-emerald-100 text-sm max-w-xs font-medium">Equipped with the latest medical technology for accurate diagnosis and compassionate treatment.</p>
              </div>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-emerald-600 rounded-full opacity-40 blur-3xl" />
              <div className="absolute top-20 right-20 w-16 h-16 border-4 border-emerald-400/20 rounded-full" />
              <div className="absolute top-40 left-10 w-8 h-8 bg-white/10 rounded-full rotate-45" />
            </div>
            
            {/* Floating Info Card */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute top-10 -right-10 bg-white p-6 rounded-[2rem] shadow-2xl border border-slate-100 z-20 hidden xl:block"
            >
              <div className="flex items-center gap-4">
                <div className="bg-emerald-100/50 p-4 rounded-xl">
                  <Activity className="h-8 w-8 text-emerald-600" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Real-time stats</p>
                  <p className="text-2xl font-black text-slate-900">99.8%</p>
                  <p className="text-[10px] font-bold text-emerald-600 px-2 bg-emerald-50 rounded-full inline-block mt-1">Accuracy Rate</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services/Features Section */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Our Excellence</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Why Choose MediCare Plus?</h3>
          <p className="text-gray-500 max-w-2xl mx-auto">Providing world-class medical facilities and professional caregivers to ensure your health state is always at its best.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl border border-emerald-50 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="bg-emerald-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:rotate-6 transition-all">
                <div className="group-hover:text-white transition-colors">
                  {React.cloneElement(feature.icon as React.ReactElement, { className: "h-7 w-7" })}
                </div>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Departments Preview */}
      <section className="bg-emerald-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-emerald-400 font-bold tracking-widest uppercase text-sm">Specialties</h2>
              <h3 className="text-3xl md:text-5xl font-bold">Our Medical Departments</h3>
            </div>
            <Link to="/departments">
              <Button className="bg-white text-emerald-900 hover:bg-emerald-50 group">
                View All Departments <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {mockDepartments.map((dept) => (
              <Link key={dept.id} to="/departments" className="group">
                <div className="bg-emerald-800/40 border border-emerald-700/50 p-8 rounded-2xl hover:bg-emerald-700 transition-colors text-center">
                  <div className="mb-4 inline-flex items-center justify-center transform group-hover:scale-110 transition-transform">
                    <Microscope className="h-10 w-10 text-emerald-400" />
                  </div>
                  <h4 className="font-bold text-lg">{dept.name}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-[-80px] z-10 sticky">
        <div className="bg-emerald-600 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl font-bold">Ready to take control of your health?</h3>
              <p className="text-emerald-50 text-lg opacity-90">Schedule your consultation today with one of our specialists. We are taking new patients in all departments.</p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/doctors">
                  <Button size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50 rounded-xl px-10">
                    Book Now
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-emerald-400 text-white hover:bg-emerald-500 rounded-xl">
                  <Phone className="mr-2 h-5 w-5" /> Emergency Call
                </Button>
              </div>
            </div>
            
            <div className="hidden md:grid grid-cols-2 gap-4">
              <div className="bg-emerald-500/30 p-6 rounded-3xl backdrop-blur-sm border border-white/10">
                <p className="text-4xl font-bold mb-1">98%</p>
                <p className="text-sm opacity-80 uppercase tracking-wider font-bold">Success Rate</p>
              </div>
              <div className="bg-emerald-500/30 p-6 rounded-3xl backdrop-blur-sm border border-white/10 mt-8">
                <p className="text-4xl font-bold mb-1">50+</p>
                <p className="text-sm opacity-80 uppercase tracking-wider font-bold">Specialists</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
