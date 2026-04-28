import React from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, Facebook, Twitter, Instagram, Linkedin, Heart, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-emerald-950 text-emerald-50 rounded-t-[3rem] pt-24 pb-12 mt-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        <div className="space-y-8">
          <Link to="/" className="flex items-center space-x-2 text-white font-bold text-2xl">
            <div className="bg-emerald-600 p-2 rounded-xl">
              <Stethoscope className="h-6 w-6" />
            </div>
            <span>MediCare <span className="text-emerald-400">Plus</span></span>
          </Link>
          <p className="text-emerald-200/60 leading-relaxed max-w-xs">
            Revolutionizing healthcare with compassion and innovation. Your wellness is our highest priority, 24 hours a day, 7 days a week.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="bg-emerald-900 border border-emerald-800 p-2.5 rounded-xl hover:bg-emerald-600 hover:text-white transition-all">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <h4 className="text-white font-bold text-lg border-l-4 border-emerald-500 pl-4">Quick Links</h4>
          <ul className="space-y-4 text-emerald-200/60">
            {['Home', 'Departments', 'Find a Doctor', 'Our Facilities', 'Terms of Service', 'Privacy Policy'].map((item) => (
              <li key={item}>
                <Link to="/" className="hover:text-emerald-400 transition-colors">{item}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="text-white font-bold text-lg border-l-4 border-emerald-500 pl-4">Services</h4>
          <ul className="space-y-4 text-emerald-200/60">
            {['Cardiology', 'Neurology', 'Pediatrics', 'Oncology', 'Emergency Care', 'Laboratory'].map((item) => (
              <li key={item}>
                <Link to="/departments" className="hover:text-emerald-400 transition-colors">{item}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="text-white font-bold text-lg border-l-4 border-emerald-500 pl-4">Get In Touch</h4>
          <ul className="space-y-4">
            <li className="flex gap-4 group">
              <div className="bg-emerald-900 p-3 rounded-xl border border-emerald-800 group-hover:bg-emerald-600 transition-colors">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-emerald-500 uppercase font-bold tracking-widest">Call us</p>
                <p className="font-medium text-white">+1 (234) 567-890</p>
              </div>
            </li>
            <li className="flex gap-4 group">
              <div className="bg-emerald-900 p-3 rounded-xl border border-emerald-800 group-hover:bg-emerald-600 transition-colors">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-emerald-500 uppercase font-bold tracking-widest">Email</p>
                <p className="font-medium text-white">support@medicareplus.com</p>
              </div>
            </li>
            <li className="flex gap-4 group">
              <div className="bg-emerald-900 p-3 rounded-xl border border-emerald-800 group-hover:bg-emerald-600 transition-colors">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-emerald-500 uppercase font-bold tracking-widest">Address</p>
                <p className="font-medium text-white">123 Health Ave, Medical District, NY</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 pt-8 border-t border-emerald-900 text-center text-emerald-200/40 text-sm">
        <p className="flex items-center justify-center gap-2">
          © {new Date().getFullYear()} MediCare Plus. Made with <Heart className="h-4 w-4 text-emerald-500 fill-emerald-500" /> for your health.
        </p>
      </div>
    </footer>
  );
}
