import React from 'react';
import { mockDepartments } from '../lib/mockData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowRight, HeartPulse, Brain, Baby, Sparkles, Stethoscope, Bone } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const iconMap: { [key: string]: any } = {
  HeartPulse: HeartPulse,
  Brain: Brain,
  Bone: Bone,
  Baby: Baby,
  Sparkles: Sparkles,
  Stethoscope: Stethoscope,
};

export default function Departments() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">Our Specializations</h1>
        <p className="text-xl text-gray-500 leading-relaxed">
          MediCare Plus provides a wide range of medical services through specialized departments, each featuring world-class equipment and expert specialists.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockDepartments.map((dept, index) => {
          const IconComponent = iconMap[dept.icon] || Stethoscope;
          return (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-emerald-50 hover:border-emerald-200 transition-all hover:shadow-xl rounded-[2.5rem] group overflow-hidden">
                <CardHeader className="pt-10 pb-6 px-10">
                  <div className="bg-emerald-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all transform group-hover:rotate-6 shadow-sm">
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-gray-900">{dept.name}</CardTitle>
                </CardHeader>
                <CardContent className="px-10 pb-10 space-y-6">
                  <CardDescription className="text-gray-600 text-lg leading-relaxed">
                    {dept.description}
                  </CardDescription>
                  <div className="pt-4 flex items-center justify-between">
                    <Link to="/doctors">
                      <Button variant="link" className="p-0 h-auto text-emerald-600 font-bold hover:no-underline flex items-center gap-2 group-hover:gap-3 transition-all">
                        Find Specialists <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                    <span className="text-xs font-bold text-emerald-100 uppercase tracking-widest group-hover:text-emerald-200 transition-colors">Dept ID: {dept.id.toUpperCase()}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <section className="bg-emerald-50 p-12 md:p-20 rounded-[3rem] text-center space-y-8 border border-emerald-100">
        <h3 className="text-3xl font-bold text-gray-900">Don't see what you're looking for?</h3>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
          Our hospital is constantly expanding. Contact our help desk for information regarding other specialized treatments and general consultasions.
        </p>
        <div className="pt-4">
          <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl px-12 h-14 text-lg">
            Contact Help Desk
          </Button>
        </div>
      </section>
    </div>
  );
}
